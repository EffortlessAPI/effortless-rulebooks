"""
ERB build parameters — the build-time reader.

The contract is docs/ERB-BUILD-PARAMETERS.md at the root of
Versioned-Stable-SSoTme-Tools; SPEC below is a copy of
docs/erb-build-parameters.json and scripts/check-erb-build-parameters.sh
asserts every copy is identical. Change the JSON and every copy together.

The .NET hub forwards each `erb*` entry of cliParams (which the effortless CLI
fills from the project's ProjectSettings and any explicit -p) as an
environment variable ERB_BUILD_PARAM_<name>=<value>. resolve_from_env() turns
those into one validated dict, defaults filled in, and fails loudly on a name
or value the contract does not know — a silently ignored setting is how two
substrates end up built with different semantics while both report green.
"""

import os
import re

ENV_PREFIX = "ERB_BUILD_PARAM_"

SPEC = {
    "version": "2026.09.13",
    "prefix": "erb",
    "parameters": {
        "erbDateDiff": {
            "default": "calendar",
            "values": ["calendar", "elapsed"],
        },
        "erbTimezone": {
            "default": "UTC",
            "values": ["UTC"],
            "pattern": r"^[A-Za-z_]+(/[A-Za-z_+-]+)*$",
        },
        "erbDateTimeText": {
            "default": "iso8601",
            "values": ["iso8601", "sql"],
        },
        "erbBlankLogic": {
            "default": "coerce",
            "values": ["coerce", "propagate"],
        },
        "erbWholeNumber": {
            "default": "by-field-type",
            "values": ["by-field-type", "integer", "decimal"],
        },
    },
}


def defaults() -> dict:
    return {name: spec["default"] for name, spec in SPEC["parameters"].items()}


def validate(params: dict) -> dict:
    """Every name known, every value allowed; returns the full dict with
    defaults filled in. Raises ValueError naming the offending entry."""
    known = SPEC["parameters"]
    resolved = defaults()
    for name, value in params.items():
        spec = known.get(name)
        if spec is None:
            raise ValueError(
                f"unknown ERB build parameter {name!r}; the contract defines "
                f"{sorted(known)} (docs/ERB-BUILD-PARAMETERS.md)")
        value = str(value).strip()
        allowed = value in spec["values"]
        pattern = spec.get("pattern")
        if not allowed and pattern is not None and re.match(pattern, value):
            allowed = True
        if not allowed:
            raise ValueError(
                f"ERB build parameter {name}={value!r} is not allowed; "
                f"expected one of {spec['values']}"
                + (f" or a value matching {pattern}" if pattern else ""))
        resolved[name] = value
    return resolved


def resolve_from_env(environ=None) -> dict:
    """The parameters the hub forwarded as ERB_BUILD_PARAM_<name>, validated,
    with defaults for the rest. On Windows the environment holds names in
    capitals (ERB_BUILD_PARAM_ERBBLANKLOGIC), so a name is matched to the
    contract's spelling regardless of case."""
    environ = os.environ if environ is None else environ
    spelling = {name.upper(): name for name in SPEC["parameters"]}
    given = {}
    for key, value in environ.items():
        if key.upper().startswith(ENV_PREFIX):
            name = key[len(ENV_PREFIX):]
            given[spelling.get(name.upper(), name)] = value
    return validate(given)
