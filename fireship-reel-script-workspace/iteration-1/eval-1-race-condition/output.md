TITLE: two people, one bank account, zero money
HOOK: "I just withdrew $100 from an account with $100 in it. Twice."
1. VO: "I just withdrew a hundred dollars from an account with a hundred dollars in it. Twice." ON SCREEN: ATM, balance reads -$100.
2. VO: "That's a race condition. Two threads read the same balance at the same time, both see a hundred, both approve, and both write back zero." ON SCREEN: two arrows reading one variable.
3. VO: "It's like two people editing the same Google Doc, except nobody notices until the money's gone." ON SCREEN: two cursors, one doc.
4. VO: "In code, the dangerous part is read, check, write. Anything can happen between those steps, and in production, it will." ON SCREEN: code `if (balance >= amt) { balance -= amt }`.
5. VO: "The fix is to make that sequence atomic: a lock, a database transaction, or a single UPDATE with a WHERE clause." ON SCREEN: `UPDATE accounts SET balance = balance - 100 WHERE id = 1 AND balance >= 100`.
LAST LINE: "Do that, and your bank will finally lose money only the old-fashioned way, through a Friday deploy."
EST. LENGTH: 138 words, about 50 seconds
CAPTION: concurrency is just trust issues with extra steps #programming #coding
