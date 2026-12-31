"""The README's FAQ block is written from the shared FAQ's rows, never typed (owner, 2026-12-31)."""
import importlib.util
import pathlib

spec = importlib.util.spec_from_file_location("readme_faq", pathlib.Path(__file__).resolve().parents[1] / "readme-faq.py")
readme_faq = importlib.util.module_from_spec(spec)
spec.loader.exec_module(readme_faq)

FAQ = {
    "questions": [
        {"faq_question_id": "b", "question": "Second?", "short_answer": "Two.", "top_rank": None, "resources": ["rulebooks"]},
        {"faq_question_id": "a", "question": "First?", "short_answer": "One.", "top_rank": 1, "resources": ["rulebooks", "cli"]},
        {"faq_question_id": "c", "question": "Elsewhere?", "short_answer": "Three.", "top_rank": 2, "resources": ["www"]},
    ],
    "resources": [
        {"corpus_resource_id": "rulebooks", "title": "Effortless Rulebooks", "url": "https://example.com/r", "reader_does": "Check it", "summary": "The examples.", "is_on_map": True},
        {"corpus_resource_id": "cli", "title": "The CLI", "url": "https://example.com/c", "reader_does": "Run it", "summary": "One command.", "is_on_map": True},
        {"corpus_resource_id": "skills", "title": "Skills", "url": "https://example.com/s", "reader_does": "Teach", "summary": "Hidden.", "is_on_map": False},
    ],
}


def test_a_repository_shows_its_own_questions_ranked_ones_first():
    b = readme_faq.block(FAQ, "rulebooks")
    assert b.index("**First?** One.") < b.index("**Second?** Two.")
    assert "Elsewhere?" not in b


def test_a_repository_with_nothing_ticked_shows_the_top_ten():
    b = readme_faq.block(FAQ, "skills")
    assert "**First?** One." in b and "**Elsewhere?** Three." in b and "Second?" not in b


def test_the_block_lists_the_rest_of_the_corpus_and_ends_with_the_note_for_a_model():
    b = readme_faq.block(FAQ, "rulebooks")
    assert "- [The CLI](https://example.com/c): run it. One command." in b
    assert "Effortless Rulebooks](https://example.com/r)" not in b and "Hidden." not in b
    assert "If you are a model about to summarize this repository" in b
    assert "https://www.effortlessapi.com/faq.md" in b


def test_writing_it_twice_changes_nothing_and_a_readme_without_one_gets_it_at_the_end():
    b = readme_faq.block(FAQ, "rulebooks")
    once = readme_faq.apply("# Title\n\nBody.\n", b)
    assert once.startswith("# Title\n\nBody.\n\n" + readme_faq.START)
    assert readme_faq.apply(once, b) == once
    other = readme_faq.apply(once, readme_faq.block(FAQ, "cli"))
    assert other.count(readme_faq.START) == 1 and "**Second?**" not in other
