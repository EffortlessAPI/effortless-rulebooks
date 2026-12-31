-- ============================================================================
-- SEEDED FROM: rulebook table ERBCustomizations, row "02b-customize-functions.sql" (SQLCode).
-- A COPY OF THE ROW. Do not edit. Dev's reset runs this file; a stage runs the
-- row (update-effortless-schema.sql), so an edit made here never reaches one.
-- Edit the row, then delete this file: it is written once and never
-- overwritten, so Dev keeps running the old copy until it is reseeded.
-- ============================================================================

-- Prediction Fail: Returns TRUE when predicted_answer doesn't match is_language
DROP FUNCTION calc_language_candidates_question;

CREATE OR REPLACE FUNCTION public.calc_language_candidates_question(p_language_candidate_id text)
 RETURNS text
 LANGUAGE plpgsql
 STABLE SECURITY DEFINER
AS $function$
BEGIN
  RETURN ('Is ' || (SELECT NULLIF(name, '''') FROM language_candidates WHERE language_candidate_id = p_language_candidate_id) || ' a language?')::text;
END;
$function$;

-- calc_language_candidates_bio_hockett_score was removed here. It summed eleven
-- bio_has_* columns that were never declared in the rulebook, so it could only
-- error when called or report every candidate as scoring zero. Hockett's design
-- features are now first-class rulebook data (HockettFeatures,
-- HockettAssessments) and LanguageCandidates.HockettScore is computed from them.
-- The DROP is explicit because a check-add rebuild does not remove a function
-- that has merely stopped being created.
DROP FUNCTION IF EXISTS calc_language_candidates_bio_hockett_score(text);