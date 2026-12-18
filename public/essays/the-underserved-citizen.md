## I · The Citizen I Never See
![](/essays/img/005_01.jpg)

Some years ago I worked on a system for watching a forest. Cameras at its edges, and a visualisation that let a ranger see movement across the landscape, human and animal both, and pick out the moments when the two were about to meet badly, or when something was moving that should not have been there at all.

My user was the ranger, and I designed for him the way this work demands: for the tired eye at the end of a long shift, for the glance that has to resolve a whole landscape in a second. He was the person at the console. He was not, however, the person the system was actually for.

The person the system was actually for lived at the fringe of that forest. She is the one whose field lies where the herd comes through, whose path runs along the treeline at dusk, whose livestock and crop and body carry the risk that all those cameras existed to reduce. She was the reason for the whole apparatus. She was never in a room where it was discussed. Nobody drew her in a persona deck. She has no way to tell anyone whether it worked.

I never met her. That is the honest centre of it, and it was not unique to that project. Across a decade of public-systems work there is a citizen I have designed for over and over and almost never seen: at a counter in a small town, on a borrowed phone on a bad network, trying to complete something the state requires of her, or simply living at the edge of a system built in her name. And somewhere in what we built, she stops, or is missed, or is never reached at all. Nothing records it. This essay is about her, the underserved citizen, and about what it actually takes to design for a person the system is structured not to notice.

## II · Not the Middle, the Margin
![](/essays/img/005_02.jpg)

Underserved is a soft word for a hard fact. Every public system serves someone well: the literate, connected, confident citizen who resembles the people who built it. The question is what happens at the margins, and the margins in India are not a rounding error. They are hundreds of millions of people.

Inclusive design, as the industry practises it, tends to aim at the accessible-looking middle: the user who is slightly older, slightly less confident, on a slightly older phone. That is not the person the public system fails. The person it fails is at the actual bottom of the distribution, the first-time user with no digital literacy, the woman who has never owned the phone she is borrowing, the labourer whose language the state has not bothered to support properly, the elderly hand whose fingerprints no longer read. Designing for the middle and calling it inclusion is how a service passes every check and still excludes the people it most exists to serve. The margin is not the edge case. In the public interest, the margin is the case. Design for the margin, and the middle is served. Design for the middle, and the margin is lost.

![](/essays/img/005_03.jpg)

:::principles From first principles: A system fits the people who built it
Put aside intentions, which are usually good, and ask how a public system comes to fit some citizens and not others. Four facts remain.

1. Every design decision rests on assumptions about the user: what they can read, what device they hold, what they already know, how much time they have.
2. Where no one checks an assumption, the designer fills it in from what is nearest, which is usually their own life and the lives of the people around them.
3. Testing then confirms the assumption, because the people easiest to test with are also the people most like the team.
4. So a system drifts, without anyone choosing it, toward fitting the people who built and tested it. The further a citizen is from them, the more of the gap that citizen must carry alone.

Rebuild from these and the remedy is not goodwill. It is deliberate distance. Put the furthest citizen into the assumptions on purpose: test on the oldest phone, the weakest network, the unfamiliar script, the first-time user at the fringe of the forest. Treat every assumption you did not check as one made in your own image.

Underserved is rarely the result of neglect. It is the default result of designing from where we stand.

:::
## III · The Failures No Dashboard Shows
![](/essays/img/005_04.jpg)

The hardest thing about this work is that its failures are invisible, and its successes are invisible too. The person you have failed is the least likely person in the world to tell you. She does not write a review. She does not escalate. She assumes the failure is hers and not the system's, because a lifetime of dealing with institutions has taught her to assume exactly that. She simply goes without.

And going without, at the scale of a public system, is not an abstraction. When welfare was tied to biometric authentication in India, the failures that no dashboard showed turned out to be measured in hunger. Reporting by [NPR](https://www.npr.org/2018/10/01/652513097/indias-biometric-id-system-has-led-to-starvation-for-some-poor-advocates-say) linked authentication breakdowns in the public distribution system to deaths by starvation among the poorest. [Down To Earth](https://www.downtoearth.org.in/governance/many-go-without-ration-pension-in-villages-as-aadhaar-e-kyc-biometrics-errors-create-unique-problems) documented villagers going without ration and pension because worn fingerprints and e-KYC errors would not clear. [The Wire](https://thewire.in/rights/digital-exclusion-poor-elderly-face-the-brunt-of-aadhaar-based-authentication-errors) found the poor and the elderly bearing the brunt of authentication errors, and the [Pulitzer Center](https://pulitzercenter.org/stories/ai-facial-recognition-denying-food-pregnant-women-across-india) reported facial-recognition systems denying food to pregnant women across the country.

I cite these not to indict a programme, which has also reached hundreds of millions, but to make one point exactly: the person the system failed did not appear on any success metric, and the cost of her exclusion was borne entirely by her. That is the shape of failure in the public interest. It is silent, it falls on the least powerful, and it is invisible precisely to the people with the power to fix it. To design well here, you have to learn to care about outcomes you cannot see, for people who will never thank you, on the basis of evidence you must go and find because it will not come to you. Dashboards count the people who arrive. They are silent about the people who gave up.

:::case Case study: Santoshi Kumari, Simdega, Jharkhand, 2017

Santoshi Kumari was eleven years old and lived in Karimati village in Simdega district, Jharkhand. Her family's ration card had been cancelled because it was not linked to an Aadhaar number, and the local ration dealer had refused them grain for about six months. She died on 28 September 2017. Her mother and local activists said she had gone without food for about eight days. Officials said the cause was malaria; Scroll reported that no doctor's report supported that.

The rule that removed the card was a data-quality rule: cancel cards that cannot be matched to an identity number. On a dashboard, the cancellation looked like the removal of a possible duplicate. In Karimati it looked like an empty kitchen.

That is the failure no dashboard shows. The system measured whether its records were clean. It had no way to measure whether a child was fed.

:::

## IV · Passing the Audit, Failing the Person
![](/essays/img/005_05.jpg)

I have watched a government service pass every accessibility audit and still leave a citizen unable to finish a form. Everything was compliant. The contrast ratios were correct. The screen reader could parse it. The checklist was signed and filed. And the real barrier was none of the things the checklist measured. It was that the form asked, on the third screen, for a piece of information the citizen did not have and could not easily get. It was that the language was legally precise and humanly incomprehensible. It was that the flow assumed a continuity of attention and connectivity that the citizen's actual life did not provide.

The biometric story is the same lesson at national scale. An authentication system can be, by every technical measure, a success: fast, secure, auditable, correct. And it can still fail the specific human being whose fingerprints have been worn smooth by a lifetime of manual labour, who stands at the ration shop and is told, correctly and compliantly, that she is not who she says she is. Compliance is necessary and it is not sufficient, and the gap between the two is exactly where the underserved citizen lives. An audit measures whether a system meets a standard. It cannot measure whether a human being can actually get through it. Only watching a real person try, or thinking with real rigour about the person you cannot watch, tells you that. This is a teachable habit, and a design school should teach it as one: never sign off a service you have not watched a real person struggle through.

## V · Designing for the Worst Case
![](/essays/img/005_06.jpg)

So the discipline this work demands is a strange inversion of the usual one. Consumer design optimises for the median and the delighted. Public design has to be built for the worst case, the hardest user on the worst day, because in a public system the worst case is not a tail to be ignored; it is a person with a right.

You design for the citizen with the least literacy, the oldest phone, the weakest signal, the worn fingerprints, the least patience and the most at stake, and you make the system work for her. When it works for her, it works for everyone above her. When you design for the confident median, it works only for the people who were mostly fine already. This means field presence, or the most honest substitute for it you can manage. It means treating language and translation as core design problems, not localisation afterthoughts. It means designing for interruption and re-entry, for the borrowed device and the dropped connection, and above all it means building a fallback that is humane: a path for the moment the biometric fails, the network drops, the exception fires, so that an edge case never becomes a hungry family. None of it is glamorous. All of it is the actual job.

This has names in two different literatures, and both are worth borrowing. In political philosophy it is close to John Rawls’s [difference principle](https://plato.stanford.edu/entries/original-position/): a social arrangement is just not when it lifts the average but when it does the most it can for the least advantaged, the arrangement you would choose if you did not yet know, from behind his veil of ignorance, whether you would be born the ranger at the console or the woman at the forest’s edge. In design it has a plainer name, the [curb-cut effect](https://en.wikipedia.org/wiki/Curb_cut_effect). The dropped kerbs that disability activists won for wheelchair users turned out to help parents with prams, travellers with suitcases, couriers with trolleys, everyone. Build the ramp for the person who most needs it and you have built it for all. The margin, served properly, lifts the median for free. The reverse never happens.

Beneath that inversion sits a second principle, as old as engineering: a chain breaks at its weakest step. A public service is not one screen. It is a sequence: hearing about the scheme, finding the form, reading it, proving identity, uploading a document, waiting, being told the outcome. A citizen gets through only if every link holds for them. Ninety-nine strong steps and one that fails her, a fingerprint that will not read, a word she does not know, an office open only when she is at work, give the same result as a service that does not exist at all.

Reason from that and the work of improvement changes. The question is not how good the best step is but which step fails the hardest user first, and that step is the one to fix, even if it is unglamorous and sits outside the designer's screen. The same principle shapes *At the Scale of a Billion*, where a small flaw in one link, multiplied across a nation, becomes millions of people quietly turned away, and *Adhikāra-Bheda*, where the same door turns out to be a very different distance for different people.

## VI · What the Citizen Is Owed
![](/essays/img/005_07.jpg)

Underneath the craft there is a simple conviction. The citizen at the counter is not a user to be converted. She is a person to whom something is owed, by right, by a state that exists in part to serve her. When a public system fails her quietly, it is not a missed metric. It is a small breach of that obligation, multiplied by however many people the system was supposed to reach.

Gandhi left a test for exactly this, and I have never found a better one for public work. He called it his [talisman](https://www.mkgandhi.org/thiswasbapu/70gandhitalisman.htm). When you are in doubt, he wrote, recall the face of the poorest and weakest person you have seen, and ask whether the step you are about to take will be of any use to her, whether she will gain anything by it, whether it will give her back some control over her own life and destiny. Change “step” to “screen,” or “service,” or “default,” and you have the whole brief. The underserved citizen is not an accessibility box to be ticked. She is the talisman you hold the work against.

To design well for her is to take the obligation seriously: to insist that the hardest user is the one who matters most, that the invisible failure is the one worth hunting, that a service is not finished when it passes the audit but when the person it exists for can actually get through. This is not the smallest or the most crowded room in design. It is one of the largest and least attended. The underserved citizen has been waiting a long time for someone to design as if she mattered most. She should not have to wait much longer. The shift is from compliance as the finish line to the citizen as the finish line.

So go and find her. Watch her try. Fix the step that fails her first, even when it sits outside your screen. Then measure your work by whether she got through, not by whether the audit passed.

:::brief The brief: When the machine says ineligible (Karnataka)

Students write the explanation first and design the system around it. It is the Santoshi Kumari lesson turned into a specification.

**The situation.** Karnataka, like many states, reviews welfare eligibility by matching government databases, such as tax, vehicle and land records, against ration card lists. When a match removes a household, the decision is made by a rule the family never sees.

**The user who cannot leave.** A family on the outskirts of Bengaluru whose BPL card was cancelled because a relative's car is registered at their address.

**Design question.** How might an automated eligibility decision explain itself to the person it affects, and give them a real chance to correct the record?

**What you would make.** A decision notice standard: what data was used, which rule was triggered, what the family can show to reverse it, and a deadline. Add the officer's review screen and the appeal outcome.

**Partners to approach.** Karnataka's Department of Food, Civil Supplies and Consumer Affairs, the e-Governance department (Centre for e-Governance), the Karnataka State Legal Services Authority, and civil-society groups that run ration helpdesks in Bengaluru.

**As a teaching brief.** An 8-week studio. Weeks 1 to 2: students collect cancellation stories and list every data rule that can trigger an 'ineligible'. Weeks 3 to 5: they write the explanation notice for each rule before drawing any screen. Weeks 6 to 8: they design the officer's review and the appeal, and test whether a family can reverse a wrong decision on its own.

:::
:::brief The brief: When fingerprints fail (pan-India)

Students design the exception first and the happy path last.

**The situation.** Ration e-KYC has cut off elderly people and labourers whose fingerprints no longer match, and dealers can process only two bypass requests a day.

**The user who cannot leave.** A seventy-year-old agricultural labourer whose fingerprints have been worn smooth by a lifetime of work, standing at a fair price shop.

**Design question.** How might every Aadhaar-authenticated service handle the person whose biometric fails, without turning them away and without opening the door to fraud?

**What you would make.** A national exception-handling pattern: face, iris, OTP to a family phone, assisted override with audit, in that order, with the same script for the shop, the bank and the pension office.

**Partners to approach.** UIDAI's regional office in Bengaluru, the Department of Food and Public Distribution, State Bank of India's financial inclusion team, and the Right to Food campaign, which documents exclusions.

**As a teaching brief.** A 6-week studio. Weeks 1 to 2: students sit at a fair price shop and a bank correspondent's counter and log every authentication failure. Weeks 3 to 4: they design the fallback ladder and a single script for all three counters. Weeks 5 to 6: they test the script with shopkeepers and older users, timing each fallback.

*Source: Down To Earth, "Biometric failures block rations for seniors and labourers," 28 November 2024.*

:::

If you design for the citizen the system is built not to notice, I would be glad to hear from you. Write to me at [vibhav.ux8@gmail.com](mailto:vibhav.ux8@gmail.com).

## Sources
**Biometric authentication and welfare exclusion in India.** NPR, “India's

Biometric ID System Has Led To Starvation For Some Poor, Advocates

Say” ([npr.org](https://www.npr.org/2018/10/01/652513097/indias-biometric-id-system-has-led-to-starvation-for-some-poor-advocates-say)); Down To Earth, on ration and pension denial from e-KYC

and biometric errors ([downtoearth.org.in](https://www.downtoearth.org.in/governance/many-go-without-ration-pension-in-villages-as-aadhaar-e-kyc-biometrics-errors-create-unique-problems)).

**Who bears the cost.** The Wire, “Digital Exclusion: Poor, Elderly Face the

Brunt of Aadhaar-Based Authentication Errors” ([thewire.in](https://thewire.in/rights/digital-exclusion-poor-elderly-face-the-brunt-of-aadhaar-based-authentication-errors)); Pulitzer Center,

on facial recognition and food denial ([pulitzercenter.org](https://pulitzercenter.org/stories/ai-facial-recognition-denying-food-pregnant-women-across-india)).

**Justice by the worst-off.** John Rawls’s difference principle and the veil of

ignorance, Stanford Encyclopedia of Philosophy ([plato.stanford.edu](https://plato.stanford.edu/entries/original-position/)).

**The talisman.** Gandhi’s talisman, “recall the face of the poorest and

weakest” ([mkgandhi.org](https://www.mkgandhi.org/thiswasbapu/70gandhitalisman.htm)).

**The margin lifts the median.** The curb-cut effect in universal design

([overview](https://en.wikipedia.org/wiki/Curb_cut_effect)).

**Santoshi Kumari.** Scroll.in, "Denied food because she did not have Aadhaar-linked ration card, Jharkhand girl dies of starvation," 16 October 2017 ([scroll.in](https://scroll.in/article/854225/denied-food-because-she-did-not-have-aadhaar-linked-ration-card-jharkhand-girl-dies-of-starvation)).

**Biometric failures.** Down To Earth, "Biometric failures block rations for seniors and labourers," 28 November 2024.

*The forest-system account is the author's own, kept non-specific;*

*employer and client are unnamed. The welfare-exclusion evidence is as*

*cited, and is offered to illustrate a design lesson, not to indict any single*

*programme.*
