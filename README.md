# Camila Miranda • portfolio

Extract the ZIP and open index.html in a browser. No build tools or account are needed. Keep the files together. Edit index.html for the bio and contact, style.css for the design and campaigns.js for the work samples. The public PDF includes Camila’s email and omits her phone. Confirm the email before publishing.

## Add a campaign

Paste this object between the square brackets in campaigns.js. Replace the sample labels and URL. Duplicate the object for each campaign. Keep the commas. A single string works in both languages. Use a pair of strings for translations.

```js
{
  title: "Official campaign name",
  date: "",
  category: ["Event promotion", "Promoción de eventos"],
  goal: "",
  audience: "",
  role: "",
  team: "",
  tools: "",
  result: "",
  lesson: "",
  posts: [
    {label: ["Instagram announcement", "Anuncio en Instagram"], url: "https://example.org/"}
  ]
},
```

Leave unknown fields empty. Use posts: [] when there is no public link. Use only links that open for a recruiter. Multiple posts for the same initiative belong in the same posts array.

## Choose the strongest evidence

- Event promotion covers invitations, countdowns and registration reminders. Identify the deadline and the action students were asked to take.
- Program awareness introduces a service or leadership opportunity. Explain who could benefit and how students learned more.
- Community engagement covers student features, stories and event recaps. Identify whose perspective the post highlights.
- Content planning fits a series of related posts. Explain how timing or format changed between the announcement and the reminder.

Write one sentence each about what the team wanted, what Camila personally did, and one decision she would repeat or change. Name tools only if used on that project. Credit the original team. Link to the original post when the art belongs to someone else. For results include a source, a date and a metric when available. Public likes alone cannot establish attendance or registrations.

## Publish later

Put the contents of this folder at the root of the GitHub Pages repository. In Settings → Pages choose Deploy from a branch, main and / (root). Check both languages, the PDF download and each post in a signed-out mobile browser. Add the live address to the application résumé after verifying it. Keep private notes, analytics exports and the phone version of the résumé out of the repository.
