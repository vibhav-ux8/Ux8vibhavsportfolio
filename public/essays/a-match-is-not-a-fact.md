## I · Twenty-Five Men in Two Places
![](/essays/img/032_01.jpg)

In late July 2026, Delhi Police ran a facial recognition system over the crowds at a student-led protest at Jantar Mantar, the city's designated protest site. In an affidavit to the Supreme Court, the police said the system had identified 2,873 people with criminal records among the protesters between 20 and 26 July. The number was reported widely, along with its most striking details: more than a hundred people accused of murder, dozens accused of rape.

Then reporters went through prison and court records. According to Oneindia, at least 25 of the people flagged at Jantar Mantar had been inside Tihar, Mandoli or Rohini jails on the days the cameras said they were at the protest. Seventeen of them were accused of murder. They could not have been there.

The police's own position was more careful than the headline. They told the court that the 2,873 were people "prima facie having criminal antecedents," that verification was pending, and that a facial recognition match is not by itself a ground for legal action. That is correct, and it is the whole problem. A list of 2,873 names had already been entered into a court record and into public argument as identifications. Somewhere between the algorithm and the affidavit, a match had become a fact.

## II · What the System Actually Says
![](/essays/img/032_02.jpg)

A facial recognition system does not say "this is the man." It says something closer to "this face resembles that photograph in the database with a similarity score of 0.83." Everything else is interpretation by the people and processes downstream.

In 2022, records obtained under the RTI Act by the Internet Freedom Foundation showed how Delhi Police interpret that score. A match above 80 per cent similarity was treated as a positive, followed by further inquiry. Below 80 per cent, it was treated as a possible false positive, to be checked against other evidence. That is a threshold, which every system needs. But a threshold is a design decision, and it was made without any public account of how often a score of 80 per cent is wrong on Indian faces, in Indian CCTV footage, in a crowd at dusk.

The interface matters as much as the threshold. An officer who sees a name, a photograph and the word MATCH in green has been told a story. An officer who sees two images side by side, a score, the quality of the probe image, and a note that says "resemblance, not identification" has been given evidence to weigh.

:::principles From first principles: Base rates decide what a match means
Put aside the accuracy figure on the vendor's brochure and ask what a single alert actually tells you. Three facts are enough.

1. How often a system is right about a match depends not only on the system but on how many of the faces it scans actually belong to people in its database.
2. In a crowd, almost no one is on any given watchlist. So even a small error rate, applied to many thousands of innocent faces, produces more false matches than true ones.
3. The person looking at an alert sees only the alert. They do not see the thousands of faces that did not match, and so they cannot feel the base rate unless the system shows it to them.

Rebuild from these and the design question changes. It is not "how accurate is the model?" It is "of the alerts this system will raise today, in this place, how many will be wrong, and does the officer know that before acting?" Accuracy is a property of the model. The meaning of a match is a property of the situation.

So design the alert to carry its base rate with it, and design the process so that no alert can become an action without a human check that is built to disagree with it.

:::
## III · The Arithmetic of a Crowd
![](/essays/img/032_03.jpg)

Here is an illustration, with made-up but generous numbers. Suppose a camera system scans 10,000 faces at a protest in a day. Suppose ten of those people are on the watchlist being checked. Suppose the system catches 99 per cent of the people it should, and wrongly matches just 1 per cent of the people it should not.

It will flag about ten of the ten wanted people. It will also flag about a hundred of the 9,990 others. Of the 110 alerts on the officer's screen, roughly nine in ten are wrong. The system is "99 per cent accurate" and most of what it says is false.

Real systems, real crowds and real watchlists will produce different numbers. The shape does not change. When what you are looking for is rare, a test that is very good in the laboratory will still mostly find the wrong people in the field. This is not a criticism of any vendor. It is arithmetic, and it is the same arithmetic that governs medical screening, fraud detection and every other search for a rare thing in a large population.

The Jantar Mantar list makes the point without arithmetic. Twenty-five of the identifications are known to be impossible because the men were in jail. We do not know about the rest, because most people do not have a prison record to prove where they were.

## IV · Scale Is Coming
![](/essays/img/032_04.jpg)

This is not a Delhi problem. In August 2026, Gujarat Police announced a hackathon to connect more than 80,000 CCTV cameras across the state into a single network, with systems that would identify suspicious people and vehicles, match against watchlists, search across cameras and send real-time alerts. The finalists are to demonstrate on live feeds. Similar systems are being built for railway stations, festivals and city command centres across the country.

More cameras means more faces scanned, which means, by the arithmetic above, more false alerts, not fewer. The design of the alert, and of what happens after it, does not get less important with scale. It becomes the thing that decides whether the system is a tool for investigators or a machine for producing suspects.

## V · Designing the Alert Screen
![](/essays/img/032_05.jpg)

If I were asked to design the screen a police officer sees when a camera raises a match, I would start with what the officer must not be allowed to forget.

Show the evidence, not the verdict. Put the probe image from the camera and the database photograph side by side, at the same size. Show the similarity score as a number and a band, not a coloured word. Show the quality of the probe image: blur, angle, lighting, distance.

Show the base rate. Tell the officer how many alerts this camera has raised today and, where it is known, how many earlier alerts from this site were later confirmed. A screen that says "this site, this week: 4 of 61 alerts confirmed" changes how the 62nd is read.

Show what the database record is. A name in a crime database is not a conviction. Say whether the person was convicted, charged, or only recorded, and when.

Make the officer's judgement visible. Ask, before any action, what other evidence supports the match, and record the answer. An officer who confirms a match should be confirming something specific.

The first principle that makes this screen necessary is a plain fact about people: we defer to machines. When an automated system offers an answer, reviewers tend to accept it, even when their own eyes would have said otherwise, and the more often the machine is right, the less carefully they check. Researchers call this automation bias. It means that putting a human in the loop is not, by itself, a safeguard. A tired officer facing a red alert and a confident score is not reviewing a match. He is ratifying it.

So the screen has to be built to invite disagreement: evidence before verdict, the base rate in view, a question that must be answered before any action. *Authority in the Age of Generated Content* makes the same case for text, where a fluent answer borrows an authority it has not earned, and *The Operator's Console* makes it for any room where a person supervises a system that is faster than they are.

## VI · The Second Pair of Eyes
![](/essays/img/032_06.jpg)

A screen alone cannot carry the weight. The process around it has to be designed too.

A match should never travel alone. It should move through the system as a lead with its evidence attached, never as a name on a list. A list of 2,873 names in an affidavit, with the images and scores left behind, is a match that has lost its meaning in transit.

There should be a second reviewer for any match that leads to a stop, a detention or a court filing, and that reviewer should be designed to disagree: shown the probe image without the system's suggested name, and asked to say whether the two faces are the same person.

There should be a record of outcomes. Every alert, every confirmation, every error, kept and counted, so that the base rate for each site and each camera is known, published in aggregate, and used to tune thresholds. A system that never learns how often it is wrong will always be trusted more than it deserves.

## VII · The Citizen in the Frame
![](/essays/img/032_07.jpg)

I have spent much of my career designing for operators: people at consoles who must decide quickly with incomplete information. They deserve tools that make them better at their jobs, and facial recognition can be one, when it narrows a search that a human then completes.

But every operator's screen has another person in it: the citizen in the frame, who does not know they have been scanned, matched, listed or cleared. That person cannot leave the camera's view, cannot see the score, and cannot object to an error they never learn about. The only protection they have is the design of a screen they will never see, and of a process they cannot enter.

A match is not a fact. It is a question the system asks a human. Design the screen so that the human answers it.

:::brief The brief: Contesting a challan you did not earn (Delhi)

A camera match is a match, not a fact, exactly as with a face. Students design for due process: the right to see the evidence and to be heard.

**The situation.** Delhi has moved traffic challans to a digital system with virtual courts and digital Lok Adalats. Its revised framework gives a fixed window to pay or contest, and requires depositing half the fine before taking a rejected challan to court. Camera-issued challans can reach the wrong vehicle owner.

**The user who cannot leave.** A delivery rider who receives three camera challans for a bike they sold a year ago, and who cannot afford a day off to go to court.

**Design question.** How might a citizen contest an automated fine fairly, see the evidence against them, and understand what each choice will cost?

**What you would make.** A contest flow that shows the camera evidence, sets the options (pay, contest, Lok Adalat) side by side with their cost and time, and accepts proof of sale. Add a reviewer screen for the virtual court.

**Partners to approach.** Delhi Traffic Police, the Delhi State Legal Services Authority (Lok Adalats), the virtual traffic courts, and delivery riders' unions.

**As a teaching brief.** A 6-week studio. Weeks 1 to 2: students read how camera challans are issued and contested. Weeks 3 to 4: they design the contest flow and the reviewer screen. Weeks 5 to 6: they test whether a rider can contest a wrong challan in one sitting, from a phone.

*Source: DeshGujarat, report on Delhi's revised e-challan and virtual court rules, 19 November 2026.*

:::

If you build, buy or oversee recognition systems for policing or public safety, and want to think through what the operator's screen and the review process should be, I would be glad to hear from you. Write to me at vibhav.ux8@gmail.com.

## Sources
**Delhi Police affidavit, 2,873 identified.** Bar and Bench, "Facial recognition tech used at CJP protests only to find those with criminal record: Delhi Police to Supreme Court," 18 August 2026 ([barandbench.com](https://www.barandbench.com/news/litigation/facial-recognition-tech-used-at-cjp-protests-only-to-find-those-with-criminal-record-delhi-police-to-supreme-court)).

**Twenty-five flagged while in jail.** Oneindia, "Delhi Police cameras flagged 2,873 at CJP protest, including murder, rape accused, but 25 were in jail," 4 September 2026 ([oneindia.com](https://www.oneindia.com/india/delhi-police-cameras-flagged-2-873-at-cjp-protest-including-murder-rape-accused-but-25-were-in-ja-8195631.html)).

**The 80 per cent threshold.** Deccan Herald, "80% accuracy in facial recognition database is a positive match for Delhi Police: report," 17 August 2022 ([deccanherald.com](https://www.deccanherald.com/india/80-accuracy-in-facial-recognition-database-is-a-positive-match-for-delhi-police-report-1136806.html)).

**Gujarat's 80,000-camera network.** IANS, "Gujarat Police plans single network for 80,000 CCTV cameras, through AI-based hackathon," 17 August 2026 ([ianslive.in](https://ianslive.in/gujarat-police-plans-single-network-for-80000-cctv-cameras-through-ai-based-hackathon--20260817133755)).

**Delhi challan framework.** DeshGujarat, report on Delhi's revised e-challan and virtual court rules, 19 November 2026.

*Figures are as reported in the cited sources; the crowd arithmetic in section III is illustrative. The argument and interpretation are the author's own.*
