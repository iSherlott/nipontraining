# Nipon Training

A personal prototype for practicing the first groups of hiragana and katakana. It includes short study notes, romaji exercises and basic progress stored in the browser. It does not require an account or a remote database.

## Run locally

Use Node.js and npm, then run:

    npm ci
    npm start

Open http://localhost:4200. To generate the application bundles, run npm run build.

## Timeline, dependencies and scope

The earliest available local commit is dated 2025-10-03. This repository publishes a reviewed source snapshot, including the local practice screens. No maintenance or release schedule is promised.

Built with Angular 18.2.14, TypeScript and RxJS. Browser and server bundles were compiled in Windows with Node v24.19.0. The build reported a small CSS budget warning; exercises were not tested interactively. Check framework support and update dependencies before deployment.

This is an independent study app inspired by [Marugoto](https://marugoto.jpf.go.jp/en/), a Japan Foundation course. It is not an official application and does not include course audio or textbooks.

## Permissions

The author's original source is visible for review. Use, modification or redistribution requires prior written permission by email from [Sherlott Silva](https://github.com/iSherlott), subject to any conditions in that permission. Dependencies and referenced materials retain their own rights.