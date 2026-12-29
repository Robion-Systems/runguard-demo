# RunGuard demo

Corner Bakery is a small web shop with one bug, made on purpose. Use it to see how [RunGuard](https://runguard.ai) works with your own AI: the shop breaks, the error lands in your inbox, and your AI reads it there, fixes it and opens a pull request.

The shop's own test passes, so it doesn't notice the bug.

## What you need

- [Node.js](https://nodejs.org) 20.6 or newer
- A free account at [runguard.ai](https://runguard.ai)
- An AI that can change code and open pull requests on GitHub, such as Claude Code

## 1. Make your own copy

Choose **Use this template** at the top of this page and create a repository. Your AI opens its pull request there. Then get it on your computer:

```bash
git clone https://github.com/<you>/<your-copy>
cd <your-copy>
npm install
```

## 2. Connect the shop to RunGuard

1. Sign in at [runguard.ai](https://runguard.ai) and create a project called `runguard-demo`. You get a server key, which starts with `rg_`.
2. Copy `.env.example` to `.env` and put the key in it. Git ignores that file.

```bash
npm start
```

## 3. Break it

Open <http://localhost:4000> and order a bread without a note. The shop says that something went wrong, and the terminal says that RunGuard has the error.

## 4. Let your AI fix it

Connect your AI to RunGuard once. In Claude Code:

```bash
claude mcp add --transport http --scope user runguard https://api.runguard.ai/mcp
claude mcp login runguard
```

[The documentation](https://runguard.ai/docs#ai) has the steps for other apps. Then open your copy in your AI and give it this prompt:

```text
Look in RunGuard, in the project runguard-demo. Claim the newest error and read its stack trace. Find the cause in this code. Fix it on a new branch, with a test that fails without the fix. Open a pull request in this repository, and don't merge it. Then set the error to fix_ready, with the link and a short note about the cause.
```

## 5. Check it

Read the pull request, and merge it if you agree. Get the change on your computer, start the shop again and order without a note. Then set the error to **Fixed** in RunGuard, or ask your AI to do it.

## Good to know

- The shop runs on your computer but reports its errors as `production`, because that is where your AI looks first.
- One order that fails is one error. Order ten times, and it is still one entry in the inbox.

Made by [Robion Systems](https://github.com/Robion-Systems), the company behind RunGuard. [MIT license](LICENSE).
