<h1 align="center">Cutnotes</h1>

<p align="center"><strong>Self-hosted video review for small production teams: comment and draw on the exact frame.</strong></p>

<p align="center">
  <a href="docs/setup.md"><img alt="Hosting: your own Cloudflare account" src="https://img.shields.io/badge/Hosting-Your%20Cloudflare-A2FFB0?style=for-the-badge&amp;logo=cloudflare&amp;labelColor=246732"></a>
  <a href="#a-look-at-the-app"><img alt="Works in the browser on phones and computers" src="https://img.shields.io/badge/Works%20on-Phone%20%26%20desktop-B5DFE8?style=for-the-badge&amp;labelColor=29626B"></a>
</p>

<p align="center">
  <a href="docs/setup.md"><b>Set it up</b></a> ·
  <a href="docs/development.md#local-ui-preview-without-service-credentials">Try it on your computer</a> ·
  <a href="docs/project-access.md">Who can do what</a> ·
  <a href="docs/development.md">Development</a> ·
  <a href="https://github.com/Today20092/cutnotes/issues">Issues</a>
</p>

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/review-dark.webp">
    <img src="docs/images/review.webp" width="1250" alt="Reviewing a video called Opening scene. A yellow box drawn on the picture marks a person, four diamonds on the timeline mark comments, and the comments are listed beside the video with their times.">
  </picture>
</p>

Upload a cut and send your team or a client a link. They watch it in the browser and leave notes on the frame they mean, so nobody has to write "at about 1:20, on the left".

- **Comments on the moment.** Each comment keeps its time. Select it, and the video goes there.
- **Drawings on the picture.** Mark the spot with a pen, an arrow or a box.
- **A clear decision.** Choose **Request changes** or **Approve**. Tick off each comment when it is fixed.
- **Links for clients.** A guest needs no account. The link can allow viewing only, or comments and drawings, and you can revoke it.
- **Private projects.** Only Team Owners and the people you add can open a project.
- **Markers for your editor.** Export the comments as Final Cut Pro XML for Premiere. The import has [not been tested in Premiere yet](docs/marker-export.md).

## A look at the app

<table>
  <tr>
    <td valign="top"><b>Every project on one board</b><br><br><img src="docs/images/board.webp" width="1250" height="508" alt="The projects board with four columns: New, Editing, In review and Done. The project in review shows a picture from its video and four comments to do."></td>
    <td width="28%" valign="top"><b>Review on a phone</b><br><br><img src="docs/images/phone.webp" width="824" height="1400" alt="The same video on a phone, with the drawing on the picture, comment marks on the timeline, and the Request changes and Approve buttons."></td>
  </tr>
</table>

The people, projects and video in these pictures are made up.

## How it works

<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/how-it-works-dark.svg">
    <img src="docs/images/how-it-works.svg" width="960" alt="The browser gets pages and comments from your Cloudflare Worker, which keeps them in a D1 database. Video goes straight between the browser and Mux, and Mux tells the Worker when a video is ready. Clerk handles team sign-in.">
  </picture>
</p>

Your Cloudflare Worker serves the app and checks who can open what. Projects and comments stay in your database. Videos go from the browser to your Mux account, which stores and streams them.

## Set it up

One install serves one team. You need three accounts:

| Service | What it does | Plan |
| --- | --- | --- |
| [Cloudflare](https://www.cloudflare.com) | Runs the app and its database | Workers Paid |
| [Mux](https://www.mux.com) | Stores and streams the videos | Pay as you go |
| [Clerk](https://clerk.com) | Signs in your team | Its own application |

Follow the [setup guide](docs/setup.md). To look around first, [run the preview on your computer](docs/development.md#local-ui-preview-without-service-credentials). It needs none of these accounts.

## Contribute

Report a problem or an idea in [the issues](https://github.com/Today20092/cutnotes/issues). To change the code, start with the [development guide](docs/development.md).

## Support the project

You can [sponsor the work](https://github.com/sponsors/Today20092) on GitHub.

## Credits and licence

Parts of Cutnotes are adapted from [Lawn](https://github.com/pingdotgg/lawn), used under the MIT licence in [`LICENSE.lawn`](LICENSE.lawn). That file covers Lawn's code. Cutnotes has no licence of its own yet.
