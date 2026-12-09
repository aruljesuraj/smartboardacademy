SMART BOARD ACADEMY — WEBSITE FILES
====================================

Files (keep all four in the same folder):
  index.html   – page structure (home page, sign-in page, sidebar, exam screen)
  styles.css   – all colours, fonts and layout
  app.js       – everything that works: syllabus, lectures, tests, sign in,
                 payments, NTA-style exam, results
  logo.png     – your Smart Board logo

HOW TO OPEN IT
--------------
Double-click index.html. It opens in Chrome or Edge.

IMPORTANT: HOW DATA IS SAVED IN THIS VERSION
--------------------------------------------
Outside Claude there is no online database yet, so the site runs in
"Demo mode": accounts, lecture links, question papers, payments and
results are saved only in the browser on THIS computer.
Another student on another phone will not see them.

To make it a real shared website (students on their own phones, real SMS
OTP, teacher logins, payments that everyone's account can see), the
storage part of app.js must be connected to an online database such as
Google Firebase, and the files put on hosting with your own domain.

WHERE TO CHANGE THINGS IN app.js
--------------------------------
  const SUB = {...}      – the subjects, chapters and topics
  const PAT = {...}      – NEET / JEE exam patterns (time, marks)
  function sample()      – the sample question paper
  const S = {...}        – where data is saved (replace this with
                           Firebase to make the site shared)

CAMERA CHECK
------------
The camera phone check only works when the site is opened from a web
address (https://… or http://localhost), not by double-clicking the file.
