TITLE OPTIONS: SQLite in 100 Seconds | the most deployed database on Earth is one file... | SQLite in 100 Seconds (and why it's in your pocket)
[CHAPTER 1: What is SQLite]
VO: SQLite. A relational database with no server, no config, and no DBA. It's a C library that stores an entire database in a single file, which makes it the most widely deployed database in the world, and the reason your phone knows exactly how many times you've opened Uber Eats today. It was created in 2000 by D. Richard Hipp, who got tired of his app crashing every time the database server did. [VERIFY: year and reason before publishing]
ON SCREEN: Logo, then a phone with a cloud of app icons.
[CHAPTER 2: Why it works]
VO: Most databases run as a separate process that your app talks to over a network. SQLite is embedded: the engine runs inside your app, reading and writing a file on disk. It's like cooking dinner at home instead of ordering delivery and waiting for the driver to get lost.
ON SCREEN: Two diagrams, client-server vs embedded.
[CHAPTER 3: Demo]
VO: To get started, open a terminal and run sqlite3 followed by a file name. Create a table, insert a row, then select it back. No username. No password. Nothing to deploy on a Friday.
ON SCREEN: Terminal with three commands.
[CHAPTER 4: Limits]
VO: It has a single writer at a time, so it's not for your viral startup with ten thousand concurrent users. Or it is, because it turns out most apps never hit that limit, which hurts a little to say.
VO: This has been SQLite in 100 Seconds. Thanks for watching, and I will see you in the next one.
