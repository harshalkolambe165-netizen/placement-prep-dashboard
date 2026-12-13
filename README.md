# Placement Prep Dashboard

[![Open live demo](https://img.shields.io/badge/Open_live_demo-00756B?style=for-the-badge)](https://harshalkolambe165-netizen.github.io/placement-prep-dashboard/)
![HTML5](https://img.shields.io/badge/HTML5-BC4226?style=for-the-badge)
![CSS3](https://img.shields.io/badge/CSS3-2056A5?style=for-the-badge)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge)

I built this dashboard while preparing for campus placements. I wanted to keep track of my applications and answer one question about the roles I had saved. **Which skills should I practise next?**

![Dashboard with four sample roles and JavaScript ranked first](images/dashboard.png)

## Try the [live demo](https://harshalkolambe165-netizen.github.io/placement-prep-dashboard/)

1. Click **Load Sample Data**. A fresh dashboard shows four fictional roles, including two marked Applied.
2. Search for **DemoTech** and select **Applied**. One role matches.
3. Look at **Most Requested Skills**. JavaScript still appears four times because the ranking covers all saved roles, even when you filter the list.

## Features

- Add a role with its company, status, required skills and optional job link.
- See totals for Saved, Applied and Interview at a glance.
- Search by company, filter by status and delete individual applications.
- Return to saved entries after refreshing the page.

## How the skill count works

I split the skills at commas, trim extra spaces and convert names to lowercase. Each posting counts once per skill. For example, entering `React, CSS, react` adds one count each for React and CSS. A JavaScript `Map` stores the totals, which I sort from highest to lowest.

## Run locally

Open the project folder in VS Code with the Live Server extension installed. Right-click `index.html` and choose **Open with Live Server**. The sample button uses `fetch()` to read `samples.json` over HTTP.

The dashboard saves entries in `localStorage` for the current browser profile and site address. Local and published copies keep separate lists. Clearing site data removes saved entries.

## Author

[Harshal Vasudev Kolambe](https://github.com/harshalkolambe165-netizen) · BE Computer Science Engineering

