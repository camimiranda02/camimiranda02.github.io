# Camila Miranda • Portfolio

Extract the ZIP. Open index.html in a browser. The portfolio needs no build step. For GitHub Pages, place the files and media folder together at the publishing root. The public résumé includes an email address and omits the phone number.

## Media

Neon Night and the leadership conference each include an MP4 and a JPEG poster. The original MOV files stay outside the public folder.

The Big Event contains 11 photographs. The first three entries in images appear as thumbnails. Change their order in campaigns.js to feature different photos. Each image uses a file in media, bilingual alt text and a caption. Use posts for links to original recruitment posts.

## Edit a campaign

In campaigns.js each object has a stable id. Text can be a single string or a pair [English, Spanish]. Replace posts:[] with a list of links if helpful. For example:

    posts:[{label:["See the post","Ver publicación"], url:"https://example.org/"}],

To override the automatic filename, add a videos property inside that campaign. Use filenames relative to media. Replace the sample labels and names. Remove captions if there is no WebVTT file.

    videos:[
      {file:"teaser.mp4",label:["Event teaser","Avance"],captions:"teaser.vtt",language:"en"},
      {file:"recap.mp4",label:["Recap","Resumen"]}
    ],

Use videos:[] to skip all video requests for a particular entry. Keep commas between properties. Date, tools, team, result and lesson are optional. Leave missing fields empty.

## Evidence to collect

- Neon Night — confirm which logistics Camila personally handled. Add a promotional clip or an approved post and its view count with the date observed.
- The Big Event — pair a flyer or recruitment post with one verified example of a community partner request. Label any university-wide volunteer totals accordingly.
- Conference — pair an official announcement with the session or speaker it featured. Credit the original account and specify Camila’s part in posting.
- ENT — use a public handout only if approved. A text-only example works well. Avoid identifiable patient stories.

Review the first-person wording with Camila. Confirm the titles on the posts and dates before adding them. Do not use likes as evidence of attendance or increased patient access.
