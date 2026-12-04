#!/usr/bin/env python3
"""
owl_names.py: which IRI every table, field and row of a rulebook gets.

Until 2026-11-25 every class, property and individual of every rulebook was
minted in one fixed namespace (https://w3id.org/effortless-ntwf#, the namespace of
the first rulebook this tool was written for). An ontologist opening a car-sales
ontology found another project's namespace on all of it, and a rulebook that had
recorded its mappings to an existing vocabulary as rows got none of those IRIs.

The names now come from the rulebook, and from nowhere else:

  __meta__ rows (all optional; MetaKey -> StringValue, or JsonValue for a list/map;
  a plain name-value __meta__ table's Value column is read the same way)
    ontology_iri             the ontology's IRI               default https://example.org/<slug>
    ontology_namespace       where its own terms are minted   default <ontology_iri>#
    ontology_data_namespace  where its rows are minted        default the namespace
    ontology_prefix          the prefix for the namespace     default <slug>
    ontology_version_iri     owl:versionIRI
    ontology_version         owl:versionInfo
    ontology_title           dcterms:title + rdfs:label       default the rulebook's Name
    ontology_description     dcterms:description              default the rulebook's Description
    ontology_license         dcterms:license (an IRI, or text)
    ontology_creator         dcterms:creator (text, or a JSON list)
    ontology_prefixes        JSON map: prefix -> namespace, or prefix -> {"namespace", "import"}
    ontology_imports         JSON list of IRIs for owl:imports

  OntologyProfiles rows (optional table): one reused vocabulary each.
    NamespaceIri (required), Prefix (optional), ImportIri (optional: owl:imports
    it when one of its terms is used).

  SemanticMappings rows (optional table): one statement about a table or field each.
    SourcePath       Table | Table.Field | Table.Field=Value
                     (Table with MappingKind property: a junction table IS that
                     property; each row is one edge from the row its first
                     relationship field points at to the row its second does)
    TargetIri        a full IRI, or prefix:local with a declared prefix
    MappingRelation  exact | extension     the table/field IS that term: it is emitted
                                           under that IRI, nothing local is minted
                     equivalent            owl:equivalentClass / owl:equivalentProperty
                     subclass | subproperty  rdfs:subClassOf / rdfs:subPropertyOf
                     aligned               rdfs:seeAlso (no logical commitment)
    MappingKind      class | property | objectProperty | datatypeProperty |
                     annotationProperty   (optional; checked against the path)

  A relationship field mapped `exact` to one of RDF's own relations MEANS that
  relation, and makes the rows it joins classes (the "type table" pattern):
    rdf:type               the row is an instance of the row it points at: the
                           rows of the related table are CLASSES (each one also a
                           subclass of this table's class)
    owl:unionOf            the same, and the list is complete: this table's class
                           is the union of those classes (a covering axiom)
    owl:disjointUnionOf    the same, and no row is two of them: a DisjointUnion
    rdfs:subClassOf        both tables' rows are classes; the row's class is a
                           subclass of the class of the row it points at
    owl:disjointWith       both are classes, and disjoint
    owl:equivalentClass    both are classes, and equivalent
  The field keeps its own property (the rules read it); the relation is said as
  well, as class axioms and class assertions.

  A junction table between two tables of classes that IS a property (see
  SourcePath above) is a table of RESTRICTIONS: each row says "every <first> has
  some <property> <second>". Further rows on the same table (SourcePath the
  table, TargetIri one of these, exact) change what its rows say:
    owl:allValuesFrom      ...and the rows listed for a class are ALL it has
                           (a closure axiom: <property> only (b1 or b2 ...))
    owl:complementOf       each row is "has NO <property> <second>"
    owl:equivalentClass    the rows DEFINE the class: it is exactly its named
                           superclasses that satisfy every row (one definition
                           per class, over every table that defines it)

A rulebook with none of these gets a namespace of its own, derived from its name,
on the reserved example.org domain: plainly a placeholder, never somebody else's
ontology.

The generator's own bookkeeping terms (a row's key, a rule's fixpoint group) live
in the generator's namespace, erb:, so that the ontology's namespace holds the
ontology's terms and nothing else.
"""

import json
import re
from typing import Any, Dict, List, Optional, Tuple

ERB_PREFIX = 'erb'
ERB_NS = 'https://effortlessapi.com/ns/erb#'

STANDARD = {
    'rdf': 'http://www.w3.org/1999/02/22-rdf-syntax-ns#',
    'rdfs': 'http://www.w3.org/2000/01/rdf-schema#',
    'owl': 'http://www.w3.org/2002/07/owl#',
    'xsd': 'http://www.w3.org/2001/XMLSchema#',
}
# Prefixes people already use for these namespaces (prefix.cc). A vocabulary a
# rulebook names without a prefix gets its usual one.
WELL_KNOWN = {
    'http://www.w3.org/ns/shacl#': 'sh',
    'http://www.w3.org/2004/02/skos/core#': 'skos',
    'http://purl.org/dc/terms/': 'dcterms',
    'http://purl.org/dc/elements/1.1/': 'dc',
    'http://xmlns.com/foaf/0.1/': 'foaf',
    'http://www.w3.org/ns/prov#': 'prov',
    'https://schema.org/': 'schema',
    'http://schema.org/': 'sdo',
    'http://www.w3.org/2006/time#': 'time',
    'http://www.w3.org/ns/dcat#': 'dcat',
    'http://purl.org/vocab/vann/': 'vann',
    'http://purl.org/ontology/bibo/': 'bibo',
    'http://www.w3.org/ns/odrl/2/': 'odrl',
    'http://www.w3.org/ns/org#': 'org',
    'http://www.w3.org/ns/adms#': 'adms',
    'http://www.w3.org/ns/sosa/': 'sosa',
    'http://www.w3.org/ns/ssn/': 'ssn',
    'http://www.w3.org/2006/vcard/ns#': 'vcard',
    'http://rdfs.org/ns/void#': 'void',
    'http://purl.org/net/p-plan#': 'p-plan',
    'http://purl.org/spar/pro/': 'pro',
    'http://www.w3.org/ns/sparql-service-description#': 'sd',
    'http://spinrdf.org/sp#': 'sp',
}
DCTERMS = 'http://purl.org/dc/terms/'

RDF_TYPE = STANDARD['rdf'] + 'type'
# A junction table that IS a property, mapped exactly to one of these as well:
# what its rows say (see the module docstring).
JUNCTION_OPTIONS = {
    STANDARD['owl'] + 'allValuesFrom': 'only',
    STANDARD['owl'] + 'complementOf': 'not',
    STANDARD['owl'] + 'equivalentClass': 'defines',
}
# A relationship field mapped exactly to one of these MEANS it: see the module docstring.
ROW_RELATIONS = {
    RDF_TYPE: 'type',
    STANDARD['owl'] + 'unionOf': 'union',
    STANDARD['owl'] + 'disjointUnionOf': 'disjointUnion',
    STANDARD['rdfs'] + 'subClassOf': 'subClassOf',
    STANDARD['owl'] + 'disjointWith': 'disjointWith',
    STANDARD['owl'] + 'equivalentClass': 'equivalentClass',
}

IDENTITY = 'identity'
RELATIONS = {
    'exact': IDENTITY, 'extension': IDENTITY,
    'equivalent': 'equivalent',
    'subclass': 'sub', 'subproperty': 'sub', 'subclassof': 'sub', 'subpropertyof': 'sub',
    'aligned': 'see',
}
KINDS = {'class', 'property', 'objectproperty', 'datatypeproperty', 'annotationproperty'}

_IRI = re.compile(r'^[A-Za-z][A-Za-z0-9+.\-]*:[^\s<>"{}|\\^`]+$')
_CURIE = re.compile(r'^([A-Za-z][A-Za-z0-9_.\-]*):([^\s/][^\s]*)?$')
# A local name that can be written after a prefix in Turtle and in SPARQL with no
# escaping. Anything else is written as a whole <IRI>.
_LOCAL = re.compile(r'^[A-Za-z0-9_]([A-Za-z0-9_.\-]*[A-Za-z0-9_\-])?$')
_PREFIX = re.compile(r'^[A-Za-z]([A-Za-z0-9_.\-]*[A-Za-z0-9_\-])?$')
_VERSIONISH = re.compile(r'^[vV]?\d[\d.]*$')


def fail(message: str):
    raise SystemExit(f"ERROR: {message}")


def slugify(text: str) -> str:
    """'Acme LLC' -> 'acme-llc' (quotes dropped, every other run of punctuation one hyphen)."""
    out: List[str] = []
    for ch in (text or '').strip().lower():
        if ch.isalnum():
            out.append(ch)
        elif ch in '\'’"':
            continue
        elif out and out[-1] != '-':
            out.append('-')
    return ''.join(out).strip('-')


def lower_first(text: str) -> str:
    return text[0].lower() + text[1:] if text else text


def _meta(rulebook: Dict[str, Any]) -> Dict[str, Any]:
    """__meta__ as MetaKey -> value: StringValue, or JsonValue parsed."""
    table = rulebook.get('__meta__')
    out: Dict[str, Any] = {}
    if not isinstance(table, dict):
        return out
    for row in table.get('data') or []:
        if not isinstance(row, dict):
            continue
        key = str(row.get('MetaKey') or '').strip()
        if not key.startswith('ontology_'):
            continue
        # Two shapes of __meta__ are in use: typed rows (StringValue / JsonValue)
        # and plain name-value rows (Value).
        text, blob = row.get('StringValue'), row.get('JsonValue')
        if text in (None, '') and blob in (None, ''):
            text = row.get('Value')
        if blob not in (None, ''):
            try:
                out[key] = json.loads(blob) if isinstance(blob, str) else blob
            except ValueError as exc:
                fail(f"__meta__ {key}: JsonValue is not JSON ({exc})")
        elif text not in (None, ''):
            out[key] = str(text).strip()
    return out


def _rows(rulebook: Dict[str, Any], table: str, required: Tuple[str, ...]) -> List[Dict[str, Any]]:
    """The rows of an optional convention table, when it has the columns that make it one."""
    definition = rulebook.get(table)
    if not isinstance(definition, dict) or 'schema' not in definition:
        return []
    columns = {c.get('name') for c in definition.get('schema') or []}
    if not all(c in columns for c in required):
        return []
    return [r for r in definition.get('data') or [] if isinstance(r, dict)]


def _is_relationship(column: Dict[str, Any]) -> bool:
    return column.get('type') == 'relationship' and bool(column.get('RelatedTo'))


def _is_raw_value(column: Dict[str, Any]) -> bool:
    """A field whose values are typed into the rulebook as plain values (not a
    relationship, not derived by a formula)."""
    return (column.get('type', 'raw') == 'raw' and not column.get('formula')
            and not _is_relationship(column))


def _derived_prefix(namespace: str) -> str:
    """A prefix for a namespace nobody gave one: its last meaningful path segment
    (https://w3id.org/pko# -> pko), with the one before it when that alone says
    little (https://w3id.org/pko/industry# -> pko-industry)."""
    trimmed = re.sub(r'^[a-z]+://', '', namespace.rstrip('#/'))
    segments = [s for s in re.split(r'[/#]', trimmed)[1:] if s and not _VERSIONISH.match(s)]
    if not segments:
        segments = [trimmed.split('/')[0].split('.')[0]]
    name = segments[-1]
    if len(segments) > 1 and (len(name) < 3 or name.lower() in ('core', 'terms', 'ns', 'model', 'schema', 'ontology')
                              or segments[-2].lower() not in ('ns', 'ontology', 'ontologies', 'net', 'vocab', 'spar')):
        name = f'{segments[-2]}-{name}'
    name = re.sub(r'[^A-Za-z0-9_.\-]', '-', name).strip('-.').lower()
    return name if _PREFIX.match(name) else 'ns'


class Names:
    """The IRIs of one rulebook, and how to write them."""

    def __init__(self, rulebook: Dict[str, Any], fallback_name: str):
        tables = {k: v for k, v in rulebook.items() if isinstance(v, dict) and 'schema' in v
                  and not k.startswith('_') and not k.startswith('$')}
        meta = _meta(rulebook)
        self.slug = slugify(str(rulebook.get('Name') or '')) or slugify(fallback_name) or 'rulebook'

        self.ontology_iri = self._iri(meta.get('ontology_iri') or f'https://example.org/{self.slug}', 'ontology_iri')
        self.is_placeholder = 'ontology_iri' not in meta
        self.namespace = self._iri(meta.get('ontology_namespace') or self.ontology_iri.rstrip('#/') + '#',
                                   'ontology_namespace')
        self.data_namespace = self._iri(meta.get('ontology_data_namespace') or self.namespace,
                                        'ontology_data_namespace')
        self.shapes_namespace = self.ontology_iri.rstrip('#/') + '/shapes#'
        self.version_iri = self._iri(meta['ontology_version_iri'], 'ontology_version_iri') \
            if meta.get('ontology_version_iri') else None
        self.version = meta.get('ontology_version')
        self.title = meta.get('ontology_title') or str(rulebook.get('Name') or '').strip() or self.slug
        self.description = meta.get('ontology_description') or str(rulebook.get('Description') or '').strip()
        self.license = meta.get('ontology_license')
        creators = meta.get('ontology_creator') or []
        self.creators = [str(c) for c in (creators if isinstance(creators, list) else [creators]) if str(c).strip()]

        prefix = str(meta.get('ontology_prefix') or self.slug)
        if not _PREFIX.match(prefix):
            if 'ontology_prefix' in meta:
                fail(f"__meta__ ontology_prefix {prefix!r} is not a prefix name "
                     f"(letters, digits, - . _; a letter first)")
            prefix = 'r-' + re.sub(r'[^A-Za-z0-9_.\-]', '-', prefix).strip('-.')   # a name starting with a digit
        self.prefix = prefix

        # prefix -> namespace. The rulebook's own come first, so they win a tie.
        self.prefixes: Dict[str, str] = {}
        self._imports_by_namespace: Dict[str, str] = {}
        self._declare(self.prefix, self.namespace)
        if self.data_namespace != self.namespace:
            self._declare(f'{self.prefix}-data', self.data_namespace)
        self._declare(f'{self.prefix}-shapes', self.shapes_namespace)
        self._declare(ERB_PREFIX, ERB_NS)
        for name, namespace in STANDARD.items():
            self._declare(name, namespace)
        self._declare('sh', 'http://www.w3.org/ns/shacl#')
        self._declare('dcterms', DCTERMS)
        declared = meta.get('ontology_prefixes') or {}
        if not isinstance(declared, dict):
            fail("__meta__ ontology_prefixes must be a JSON object: prefix -> namespace")
        for name, value in declared.items():
            namespace = value.get('namespace') if isinstance(value, dict) else value
            if not namespace:
                fail(f"__meta__ ontology_prefixes: {name!r} has no namespace")
            self._declare(str(name), self._iri(str(namespace), f'ontology_prefixes.{name}'), explicit=True)
            if isinstance(value, dict) and value.get('import'):
                self._imports_by_namespace[str(namespace)] = self._iri(str(value['import']), f'ontology_prefixes.{name}.import')
        for row in _rows(rulebook, 'OntologyProfiles', ('NamespaceIri',)):
            namespace = str(row.get('NamespaceIri') or '').strip()
            if not namespace or not _IRI.match(namespace):
                continue
            given = str(row.get('Prefix') or '').strip()
            if given:
                self._declare(given, namespace, explicit=True)
            elif namespace not in self.prefixes.values():
                self._declare(WELL_KNOWN.get(namespace) or _derived_prefix(namespace), namespace)
            if str(row.get('ImportIri') or '').strip():
                self._imports_by_namespace[namespace] = self._iri(str(row['ImportIri']).strip(), 'OntologyProfiles.ImportIri')
        self.explicit_imports = [self._iri(str(i), 'ontology_imports') for i in (meta.get('ontology_imports') or [])]

        self._class: Dict[str, str] = {}
        self._class_parents: Dict[str, List[str]] = {}
        self._property: Dict[Tuple[str, str], str] = {}
        self._mapped_property: Dict[Tuple[str, str], str] = {}
        self.annotation_properties: set = set()
        # Terms that are somebody else's (an `exact` mapping outside this ontology's
        # namespace). They are used and declared, never labelled or constrained:
        # their own ontology says what they are.
        self.external: set = set()
        self.links: List[Tuple[str, Optional[str], str, str]] = []           # (table, field, relation, iri)
        self.conditional: List[Tuple[str, str, str, str, str]] = []           # (table, field, value, relation, iri)
        # table -> (property IRI, from-field, to-field): a junction table that IS a property
        self.junctions: Dict[str, Tuple[str, str, str]] = {}
        # (table, relationship field) -> 'type' | 'union' | 'disjointUnion' | 'subClassOf' |
        # 'disjointWith' | 'equivalentClass': what the relationship means besides itself
        self.row_relations: Dict[Tuple[str, str], str] = {}
        # tables whose rows are classes as well as individuals
        self.class_tables: set = set()
        # junction table -> {'only', 'not', 'defines'}: what its rows say (JUNCTION_OPTIONS)
        self.junction_options: Dict[str, set] = {}
        self._used_namespaces: set = set()
        self._map(rulebook, tables)

    # ---- declarations ------------------------------------------------------------

    def _iri(self, text: str, where: str) -> str:
        text = str(text).strip()
        if not _IRI.match(text):
            fail(f"{where}: {text!r} is not an IRI")
        return text

    def _declare(self, prefix: str, namespace: str, explicit: bool = False) -> None:
        if not _PREFIX.match(prefix):
            fail(f"{prefix!r} is not a prefix name (letters, digits, - . _; a letter first)")
        if namespace in self.prefixes.values():
            if explicit and self.prefixes.get(prefix) != namespace:
                # The rulebook's own word for a namespace replaces a default one.
                for old in [p for p, n in self.prefixes.items() if n == namespace]:
                    if old not in (self.prefix, ERB_PREFIX) and old not in STANDARD:
                        del self.prefixes[old]
                        break
                else:
                    return
            else:
                return
        name, n = prefix, 2
        while name in self.prefixes and self.prefixes[name] != namespace:
            if explicit:
                fail(f"the prefix {prefix!r} is declared for both <{self.prefixes[name]}> and <{namespace}>")
            name, n = f'{prefix}{n}', n + 1
        self.prefixes[name] = namespace

    def _expand(self, text: str, where: str) -> str:
        """A TargetIri as a full IRI: as written, or prefix:local with a declared prefix."""
        text = str(text).strip()
        curie = _CURIE.match(text)
        if curie and curie.group(1) in self.prefixes and not text.startswith(('http:', 'https:', 'urn:')):
            return self.prefixes[curie.group(1)] + (curie.group(2) or '')
        if _IRI.match(text) and ('://' in text or text.startswith('urn:')):
            return text
        fail(f"{where}: {text!r} is neither a full IRI nor prefix:local with a declared prefix "
             f"(declared: {', '.join(sorted(self.prefixes))})")

    # ---- the mapping rows --------------------------------------------------------

    def _map(self, rulebook: Dict[str, Any], tables: Dict[str, Any]) -> None:
        fields = {(t, c.get('name')): c for t, d in tables.items() for c in d.get('schema') or []}
        identity_class: Dict[str, List[str]] = {}
        identity_property: Dict[Tuple[str, str], Tuple[str, str]] = {}
        declared_kind: Dict[Tuple[str, str], str] = {}

        for row in _rows(rulebook, 'SemanticMappings', ('SourcePath', 'TargetIri')):
            path = str(row.get('SourcePath') or '').strip()
            target = str(row.get('TargetIri') or '').strip()
            if not path or not target:
                continue
            where = f"SemanticMappings {path} -> {target}"
            relation_text = str(row.get('MappingRelation') or 'exact').strip().lower()
            relation = RELATIONS.get(relation_text)
            if relation is None:
                fail(f"{where}: MappingRelation {relation_text!r} is not one of "
                     f"{', '.join(sorted(RELATIONS))}")
            kind = str(row.get('MappingKind') or '').strip().lower()
            if kind and kind not in KINDS:
                fail(f"{where}: MappingKind {kind!r} is not one of class, property, objectProperty, "
                     f"datatypeProperty, annotationProperty")
            iri = self._expand(target, where)
            if relation_text == 'exact' and not iri.startswith(self.namespace):
                self.external.add(iri)

            head, _, value = path.partition('=')
            table, _, field = head.strip().partition('.')
            if table not in tables:
                fail(f"{where}: the rulebook has no table {table!r}")
            if field and (table, field) not in fields:
                fail(f"{where}: {table} has no field {field!r}")
            if value and not field:
                fail(f"{where}: a value needs a field (Table.Field=Value)")

            if value:                                   # rows of Table whose Field is Value
                if kind and kind != 'class':
                    fail(f"{where}: Table.Field=Value names a class; MappingKind is {kind!r}")
                self.conditional.append((table, field, value.strip(), relation, iri))
            elif not field and iri in JUNCTION_OPTIONS:                  # what a junction table's rows say
                if relation != IDENTITY:
                    fail(f"{where}: a table's rows either are {target} restrictions (exact) or are not")
                self.junction_options.setdefault(table, set()).add(JUNCTION_OPTIONS[iri])
                continue
            elif not field and kind in ('property', 'objectproperty'):   # a junction table that IS a property
                if relation == 'see':
                    self.links.append((table, None, relation, iri))
                elif relation != IDENTITY:
                    fail(f"{where}: a table mapped to a property is that property (exact or extension), "
                         f"or aligned with it; {relation_text!r} does not apply")
                else:
                    ends = [c.get('name') for c in tables[table].get('schema') or [] if _is_relationship(c)]
                    if len(ends) < 2:
                        fail(f"{where}: a table that IS a property needs two relationship fields, the two "
                             f"ends of each edge; {table} has {len(ends)}")
                    if table in self.junctions and self.junctions[table][0] != iri:
                        fail(f"{table} is given two properties: <{self.junctions[table][0]}> and <{iri}>")
                    self.junctions[table] = (iri, ends[0], ends[1])
            elif not field:                             # the table's class
                if kind and kind != 'class':
                    fail(f"{where}: a table is a class; MappingKind is {kind!r}")
                if relation == IDENTITY:
                    if iri not in identity_class.setdefault(table, []):
                        identity_class[table].append(iri)
                else:
                    self.links.append((table, None, relation, iri))
            elif iri in ROW_RELATIONS:                  # a relationship that MEANS one of RDF's own relations
                column = fields[(table, field)]
                if relation != IDENTITY:
                    fail(f"{where}: a field either means {target} (exact) or does not; "
                         f"{relation_text!r} does not apply")
                if not _is_relationship(column):
                    fail(f"{where}: only a relationship field can mean {target}; {table}.{field} is not one")
                meaning = ROW_RELATIONS[iri]
                self.row_relations[(table, field)] = meaning
                self.class_tables.add(column['RelatedTo'])
                if meaning in ('subClassOf', 'disjointWith', 'equivalentClass'):
                    self.class_tables.add(table)
                continue
            else:                                       # a field's property
                if kind == 'class':
                    fail(f"{where}: a field is a property; MappingKind is class")
                if kind:
                    declared_kind[(table, field)] = kind
                if relation == IDENTITY:
                    key = (table, field)
                    if key in identity_property and identity_property[key][0] != iri:
                        fail(f"{table}.{field} is given two identities: <{identity_property[key][0]}> and "
                             f"<{iri}> (SemanticMappings). Keep one exact/extension row; make the other aligned.")
                    identity_property[key] = (iri, where)
                else:
                    self.links.append((table, field, relation, iri))
            if relation != 'see':
                self._used_namespaces.add(self._namespace_of(iri))

        for table in sorted(self.junction_options):
            if table not in self.junctions:
                fail(f"SemanticMappings {table}: owl:allValuesFrom / owl:complementOf / owl:equivalentClass say what "
                     f"the rows of a table that IS a property mean; {table} is not mapped to a property "
                     f"(SourcePath {table}, MappingKind property, exact)")

        # Classes. A table mapped to one term that no other table has IS that
        # class. A term two tables share cannot tell their rows apart, and every
        # rule is aimed at one table's rows; and a table may be mapped to several
        # terms (its rows are typed with each). Such a table keeps a class of its
        # own under the term(s), and its rows carry every one of those types.
        shared: Dict[str, List[str]] = {}
        for table, iris in identity_class.items():
            for iri in iris:
                shared.setdefault(iri, []).append(table)
        for table in tables:
            iris = identity_class.get(table, [])
            if len(iris) == 1 and len(shared[iris[0]]) == 1:
                self._class[table] = iris[0]
            else:
                self._class[table] = self.namespace + table
                if iris:
                    self._class_parents[table] = list(iris)

        # Properties. One IRI is one property: it cannot be two fields of one
        # table, nor an object property here and a datatype property there.
        #
        # A field name is one property wherever it appears (Orders.Status and
        # Invoices.Status are both :status). The one case that cannot hold: a
        # name that is a relationship in one table and holds plain values, typed
        # into the rulebook, in another. Those would be IRIs and literals on one
        # property, which OWL 2 DL forbids, so the plain one is named after its
        # table too (:status_Invoices). A derived field of that name (a lookup
        # of the relationship) stays with the relationship: what it derives is
        # the related row.
        relationship_names = {f for (t, f), c in fields.items() if _is_relationship(c)}
        by_iri: Dict[str, List[Tuple[str, str]]] = {}
        for (table, field), column in fields.items():
            mapped = identity_property.get((table, field))
            own = self.namespace + lower_first(field)
            if field in relationship_names and _is_raw_value(column):
                own = f'{own}_{table}'
            iri = mapped[0] if mapped else own
            self._property[(table, field)] = iri
            if mapped:
                self._mapped_property[(table, field)] = iri
                by_iri.setdefault(iri, []).append((table, field))
        for iri, uses in sorted(by_iri.items()):
            per_table: Dict[str, str] = {}
            kinds = set()
            for table, field in uses:
                if table in per_table:
                    fail(f"{table}.{per_table[table]} and {table}.{field} are both mapped to <{iri}>. "
                         f"One row cannot hold two values of one property; map one of them as aligned.")
                per_table[table] = field
                column = fields[(table, field)]
                if _is_relationship(column) or column.get('type') == 'closure':
                    natural = 'objectproperty'
                elif _is_raw_value(column):
                    natural = 'datatypeproperty'
                else:
                    natural = None      # derived: it holds whatever its formula reads
                kind = declared_kind.get((table, field)) or 'property'
                if kind == 'property':
                    kind = natural
                elif kind != 'annotationproperty' and natural and kind != natural:
                    fail(f"SemanticMappings {table}.{field} -> <{iri}>: MappingKind says {kind}, but the field "
                         f"is {'a relationship' if natural == 'objectproperty' else 'not a relationship'}")
                if kind:
                    kinds.add(kind)
            if len(kinds) > 1:
                fail(f"<{iri}> is the exact term of fields of different kinds: "
                     + ', '.join(f"{t}.{f}" for t, f in uses)
                     + ". In OWL 2 DL one IRI cannot be both an object and a datatype property. Give every one "
                       "of these rows MappingKind annotationProperty (the usual choice for Dublin Core terms), "
                       "or make the odd ones aligned.")
            if kinds == {'annotationproperty'}:
                self.annotation_properties.add(iri)

    # ---- reading names -----------------------------------------------------------

    def class_iri(self, table: str) -> str:
        """The class a table's rows belong to (its own, or the term it is mapped to)."""
        return self._class.get(table) or self.namespace + table

    def class_parents(self, table: str) -> List[str]:
        """The terms a table is mapped to when it keeps a class of its own under
        them (a term shared with another table, or several terms at once)."""
        return self._class_parents.get(table, [])

    def property_iri(self, table: str, field: str) -> str:
        return self._property.get((table, field)) or self.namespace + lower_first(field)

    def mapped_property(self, table: str, field: str) -> Optional[str]:
        """The term a field is exactly mapped to, or None when it has a name of its own."""
        return self._mapped_property.get((table, field))

    def property_uses(self) -> Dict[str, List[Tuple[str, str]]]:
        """IRI -> the (table, field) pairs emitted under it."""
        uses: Dict[str, List[Tuple[str, str]]] = {}
        for key, iri in self._property.items():
            uses.setdefault(iri, []).append(key)
        return uses

    def _namespace_of(self, iri: str) -> str:
        best = ''
        for namespace in self.prefixes.values():
            if iri.startswith(namespace) and len(namespace) > len(best):
                best = namespace
        if best:
            return best
        cut = max(iri.rfind('#'), iri.rfind('/'))
        return iri[:cut + 1]

    def imports(self) -> List[str]:
        """owl:imports: what the rulebook lists, and each vocabulary with an import
        address whose terms this ontology actually uses."""
        out = list(self.explicit_imports)
        for namespace, address in sorted(self._imports_by_namespace.items()):
            if namespace in self._used_namespaces and address not in out:
                out.append(address)
        return out

    # ---- writing names -----------------------------------------------------------

    def term(self, iri: str) -> str:
        """An IRI as Turtle and SPARQL both read it: prefix:local when a declared
        prefix fits and the rest needs no escaping, else <iri>."""
        best = None
        for prefix, namespace in self.prefixes.items():
            if iri.startswith(namespace) and _LOCAL.match(iri[len(namespace):]):
                if best is None or len(namespace) > len(self.prefixes[best]):
                    best = prefix
        if best is None:
            return f'<{iri}>'
        return f'{best}:{iri[len(self.prefixes[best]):]}'

    def cls(self, table: str) -> str:
        return self.term(self.class_iri(table))

    def prop(self, table: str, field: str) -> str:
        return self.term(self.property_iri(table, field))

    def local(self, name: str) -> str:
        """A term of the ontology's own namespace."""
        return self.term(self.namespace + name)

    def shape(self, name: str) -> str:
        return self.term(self.shapes_namespace + name)

    def used_prefixes(self, text: str) -> List[Tuple[str, str]]:
        """The (prefix, namespace) pairs a piece of Turtle or SPARQL uses."""
        found = set(re.findall(r'(?<![\w<:/#.\-])([A-Za-z][A-Za-z0-9_.\-]*):(?![/:])', text))
        return [(p, n) for p, n in self.prefixes.items() if p in found]

    def turtle_prefixes(self, text: str) -> List[str]:
        return [f'@prefix {p}: <{n}> .' for p, n in self.used_prefixes(text)]

    def sparql_prefixes(self, text: str, indent: str = '') -> List[str]:
        return [f'{indent}PREFIX {p}: <{n}>' for p, n in self.used_prefixes(text)]

    def manifest(self, tables: Dict[str, Any], key_fields: Dict[str, str]) -> Dict[str, Any]:
        """What a consumer needs to find a rulebook's cells in the graph without
        knowing how any name was minted."""
        out_tables: Dict[str, Any] = {}
        for table, definition in tables.items():
            if table.startswith('_') or table.startswith('$'):
                continue
            out_tables[table] = {
                'class': self.class_iri(table),
                'keyField': key_fields.get(table),
                'fields': {c.get('name'): self.property_iri(table, c.get('name'))
                           for c in definition.get('schema') or [] if c.get('name')},
            }
        return {
            'generator': 'rulebook-to-owl',
            'ontology': {'iri': self.ontology_iri, 'versionIri': self.version_iri,
                         'namespace': self.namespace, 'dataNamespace': self.data_namespace,
                         'prefix': self.prefix, 'placeholder': self.is_placeholder},
            'prefixes': dict(self.prefixes),
            'keyProperty': ERB_NS + 'key',
            'derivedProperty': ERB_NS + 'derived',
            'tables': out_tables,
            'junctions': {table: {'property': iri, 'from': start, 'to': end}
                          for table, (iri, start, end) in sorted(self.junctions.items())},
        }
