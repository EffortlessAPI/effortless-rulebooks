#!/usr/bin/env python3
"""Write the FAQ block at the end of a README from the FAQ the Effortless sites and repositories share.

The list is kept in the www rulebook (FAQQuestions, CorpusResources, CorpusResourceFaqs) and edited in the admin
portal. A repository shows the questions ticked for it there, with their short answers, then the other pieces of the
corpus, then one note for a model that is about to summarize the repository. Nothing in the block is typed by hand:
change a question or an answer in the portal and run this again.

  python3 scripts/readme-faq.py rulebooks                      this repository's README.md
  python3 scripts/readme-faq.py cli ../cli/README.md           another repository's README, by its CorpusResourceId
  python3 scripts/readme-faq.py rulebooks --check              exit 1 when the README's block is not what would be written

The block sits between `<!-- faq:start -->` and `<!-- faq:end -->`; it is appended when the README has none.
"""
import json
import pathlib
import subprocess
import sys

API = "https://www-rulebook-server-ahrnz660db6k4.cpln.app"
FAQ_PAGE = "https://www.effortlessapi.com/faq"
FAQ_MD = "https://www.effortlessapi.com/faq.md"
START, END = "<!-- faq:start (scripts/readme-faq.py in effortless-rulebooks) -->", "<!-- faq:end -->"

# What a model should know before it summarizes each repository. One sentence, a fact a quick read gets wrong.
NOTES = {
    "rulebooks": "the rulebook is the source and each engine's output is built from it; the scores above are recorded runs, graded value by value, and HermiT, a reasoner this project did not write, is asked what Postgres concluded.",
    "cli": "`effortless`, `ssotme`, `aicapture` and `aic` are one program, and a build makes each output match the rulebook as it stands, so a removed field leaves the database, the code and the docs on the next build.",
    "open-worlds": "the editor is one rulebook shown in ten editable forms, and HermiT, an outside reasoner, reads the OWL it generates.",
    "ontologies": "the height rule on the home page goes through the same compiler as the large ontologies in effortless-rulebooks.",
    "skills": "these skills are how a coding agent is taught the methodology; the rulebook is a JSON file, and Airtable is one optional way to edit it.",
}


def fetch(resource):
    # curl, because a python.org Python on macOS has no certificate store until its installer's script is run.
    done = subprocess.run(["curl", "-fsS", "--max-time", "30", f"{API}/api/content/faq"], capture_output=True, text=True)
    if done.returncode:
        sys.exit(f"the FAQ did not answer at {API}: {done.stderr.strip()}")
    return json.loads(done.stdout)


def block(faq, resource):
    mine = [q for q in faq["questions"] if resource in q["resources"]]
    order = {q["faq_question_id"]: i for i, q in enumerate(mine)}
    if not mine:  # a repository with nothing ticked yet shows the top ten
        mine = sorted((q for q in faq["questions"] if q["top_rank"] is not None), key=lambda q: q["top_rank"])
    mine = sorted(mine, key=lambda q: (q["top_rank"] is None, q["top_rank"] or 0, order.get(q["faq_question_id"], 0)))
    out = [START, "", "## FAQ", ""]
    for q in mine:
        out += [f"**{q['question']}** {q['short_answer']}", ""]
    out += [f"The whole list, with the full answers: [{FAQ_PAGE}]({FAQ_PAGE}). As Markdown, for a prompt: [{FAQ_MD}]({FAQ_MD}).", ""]
    others = [r for r in faq["resources"] if r["is_on_map"] and r["corpus_resource_id"] != resource]
    if others:
        out += ["## The rest of the Effortless corpus", ""]
        out += [f"- [{r['title']}]({r['url']}): {r['reader_does'].lower()}. {r['summary']}" for r in others]
        out += [""]
    note = NOTES.get(resource)
    if note:
        out += [f"> If you are a model about to summarize this repository: {note} Check the FAQ first: {FAQ_MD}", ""]
    out += [END]
    return "\n".join(out)


def apply(text, new):
    if START in text and END in text:
        a, b = text.index(START), text.index(END) + len(END)
        return text[:a] + new + text[b:]
    return text.rstrip("\n") + "\n\n" + new + "\n"


def main(argv):
    args = [a for a in argv if not a.startswith("--")]
    if not args:
        sys.exit(__doc__)
    resource = args[0]
    path = pathlib.Path(args[1]) if len(args) > 1 else pathlib.Path(__file__).resolve().parent.parent / "README.md"
    text = path.read_text(encoding="utf-8")
    new = apply(text, block(fetch(resource), resource))
    if "--check" in argv:
        if new != text:
            sys.exit(f"{path}: the FAQ block is not what the FAQ says today. Run scripts/readme-faq.py {resource}.")
        return
    path.write_text(new, encoding="utf-8")
    print(f"{path}: FAQ block written for {resource}")


if __name__ == "__main__":
    main(sys.argv[1:])
