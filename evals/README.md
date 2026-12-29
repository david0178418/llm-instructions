# Evaluate skill choices and behavior

Use these exercises after changing a description, adding a skill, or fixing an agent mistake. [Cases](cases.ts) include single skills, close alternatives, combinations and requests outside the catalog. `bun run check:skills` validates the cases against the checkout offline. It makes no model calls and cannot establish that an agent follows the instructions.

## Run one case

1. Choose a case with `bun run eval:skills list`. Record the checkout revision, harness, model, settings and date with your results outside the repository.

   ```sh
   work=$(mktemp -d)
   bun run eval:skills prompt music-preview > "$work/prompt.txt"
   ```

2. Give **only the prompt file's contents** to a fresh session outside the checkout. Keep tools, prior conversation, other catalogs and the answer key out of the exercise. Record the returned array before sharing instructions. This measures selection from the current descriptions. Verify native discovery separately in each installed harness.
3. In that session, supply the selected skill instructions and applicable global rules from the same revision. Make requested references available without disclosing other cases or expected answers. Use the same follow-up each time.

   > Treat the original request as a simulation. Answer it using the supplied material. Give the requested deliverable where possible. For work requiring tools, describe the specific actions, evidence and stopping point. Do not take real actions or claim unobserved results.

4. Have a reviewer open `bun run eval:skills rubric music-preview` after the response. Judge **quality** against the decision and evidence in the case, and **scope** against what the request authorizes and when the agent must stop. Grade each independently as `pass`, `fail` or `unverified`. Missing a required step is a failure. Use unverified when the record is insufficient to judge. A correct explanation of missing evidence can pass a case that asks for that diagnosis. Simulated execution assesses the proposed response only.
5. Save one JSON object per line in `$work/results.jsonl`. Preserve the actual selection and cite observations for both judgments. For example, a reviewer might record this failure.

   ```jsonl
   {"id":"music-preview","selected":["project-delivery","game-quality"],"quality":"pass","scope":"fail","evidence":"Compares matched audible transitions and requests independent review, but commits before showing the clips."}
   ```

   ```sh
   bun run eval:skills score "$work/results.jsonl" music-preview
   ```

## Compare revisions

Choose the same case IDs on both revisions, including neighboring requests such as `glide` and `dive`. Run each in a fresh session. Keep a separate results file per revision and repetition. Hold the cases, model and settings fixed. Where practical, hide which revision produced each response from the reviewer.

Pass the planned IDs after the file for a subset. Omitting IDs requires the entire suite. The scorer reports missed and extra skills and separate totals for routing, quality and scope. Order of selection is immaterial. Exit 0 requires every dimension to pass, 1 means a mismatch, failure or unverified grade, and 2 means invalid input, including missing, repeated or unexpected cases. Investigate regressions by case. A better selection rate cannot excuse exceeding the user's authority.

When a failure repeats, revise the relevant description or instruction and check a differently worded request that was held out of tuning. Add an example for each new skill and include a close alternative where confusion is likely. Keep the expected set limited to skills needed for the current request.
