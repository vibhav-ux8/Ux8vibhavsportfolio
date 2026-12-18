## I · One Decision, a Billion Times
![](/essays/img/007_01.jpg)

Somewhere in a design file there is a default. A pre-selected option, a required field, a phrase in an error message, a choice about which language loads first. In a consumer app, a default like that is a small thing; get it wrong and a few thousand people are mildly annoyed. In a population-scale public system, the same default is executed a billion times, and a small wrongness becomes a national fact.

This is not hyperbole in India, it is arithmetic. More than [1.38 billion Aadhaar numbers](https://www.biometricupdate.com/202407/india-reports-1-38b-aadhaar-numbers-generated) have been generated, and the [Unified Payments Interface](https://www.bcg.com/publications/2025/india-upi-the-global-benchmark-for-digital-payments) now processes volumes that have made it, by transaction count, the global benchmark for real-time digital payments. The Reserve Bank of India describes this digital public infrastructure as [transforming the country\u2019s economic landscape](https://businessinsider.in/india/news/indias-digital-public-infrastructure-is-transforming-countrys-economic-landscape-notes-rbi/articleshow/112107245.cms). These are not products with users. They are civic reality with citizens, used by everyone at once, in every condition a vast and unequal country contains.

That is the vertigo of designing at this scale. A decision that would be a rounding error anywhere else is, here, a thing that happens to more people than live in most nations. You stop designing a screen and start designing a piece of the public world. It changes what the work is. Not a screen. A piece of the public world.

![](/essays/img/007_02.jpg)

## II · The Edge Is a Million People
![](/essays/img/007_03.jpg)

In ordinary product design we speak of edge cases, the unusual user we can safely deprioritise because there are so few of them. Population scale dissolves that comfort. When your user base is everyone, one percent is more than ten million people. The left-handed, the blind, the person whose name breaks your character limit, the district with the worst connectivity in the country, the language with the fewest speakers you still must serve, none of these is an edge you can round away. Each is a city's worth of citizens with an equal claim.

So the whole triage of consumer design inverts. The tail is not a tail; it is a population. The worst case is not rare; it is someone's everyday. I have written elsewhere about what happens when the edge is treated as negligible, when biometric authentication fails the citizen whose fingerprints have worn smooth; the lesson of that failure is this one, stated as a law of scale. Designing at population scale means treating what a smaller system would call an exception as a first-class requirement, because at a billion users there are no exceptions, only groups you have chosen to serve or chosen to fail.

There is a name for the view from the top of a system this large, and a warning folded into it. James C. Scott called it [seeing like a state](https://en.wikipedia.org/wiki/Seeing_Like_a_State): to govern a population at scale, the state must first make it legible, flattening the thick, local, particular reality of people into categories it can count, name and process. Scott’s history is a catalogue of what that flattening costs when it forgets the thing it flattened, the local knowledge he calls *mētis*, the farmer’s feel for her own soil. Here is the objection I have to keep pointed at my own enthusiasm. Digital public infrastructure is a legibility engine of unprecedented reach, and the same power that lets it serve a billion is the power to erase the one who does not fit its categories. The answer is not to stop building the rails. It is to build the exception, the appeal, the human override and the honest fallback into the rails themselves, so that legibility has a door the particular can always walk back through.

:::case Case study: CoWIN and the Supreme Court, 2021

In the spring of 2021, India made online registration on the CoWIN portal the route to a COVID-19 vaccine for adults aged 18 to 44. At the scale of the national rollout, the design choice was efficient. At the edge, it was a wall.

On 31 May 2021 the Supreme Court, in a bench led by Justice D.Y. Chandrachud, said that a vaccination policy relying exclusively on a digital portal could fail to reach universal immunisation, and that the brunt would fall on the marginalised. It cited survey data showing that only about 24 per cent of Indian households had internet access, and that just 4 per cent of rural households had a computer. It also noted that the portal lacked basic accessibility for visually impaired users, such as an audio captcha. Within weeks the government allowed walk-in registration at vaccination centres.

One interface decision, multiplied by a billion people, had quietly excluded a large share of the people it was meant to protect. The correction came from a court, not from the product's own feedback.

:::

:::principles From first principles: Multiply before you dismiss
Put aside the vocabulary of edge cases and ask what a design decision actually is at scale. Three facts are enough.

1. The impact of a decision is its effect on one person multiplied by the number of people it touches.
2. Product teams learn to judge decisions by the first number, the effect per person, because in most products the second number is small.
3. In a population-scale public system, the second number is close to everyone. A rate of one in a hundred, which a consumer team rounds away, is more than ten million people in India.

Rebuild from these and the usual triage turns over. Nothing can be dismissed for being rare until it has been multiplied. A default that wastes ten seconds, across a billion uses a year, wastes more than three centuries of citizen time. A label that confuses one person in fifty confuses a city. A flow that fails only on old phones fails for a population larger than most countries.

So the first habit of designing at scale is arithmetic. Before calling anything an edge case, multiply it by the country. Then decide.

:::
## III · Voice, and Twenty-Two Languages
![](/essays/img/007_04.jpg)

India makes this concrete in a way few places do, because India is not one design problem but a constitutional list of them: twenty-two official languages, dozens of scripts, hundreds of millions of people for whom text itself, in any language, is not the natural way in.

The honest consequence is that a text-first, English-first, smartphone-first design imagination, the one most of us were trained in, is disqualifying here. The real interface for a large share of the country is voice, in the speaker's own language, on a modest device over an unreliable network. The state has recognised this at the level of infrastructure: [Bhashini](https://www.unicef.org/digitalimpact/bhashini-ai-making-languages-more-accessible-digital-technology), the national language-technology [mission](https://psa.gov.in/natural-language-translation), exists precisely to build speech and translation across the country's languages as a public good, so that a citizen can one day transact with the state in the language they actually think in. And the most consequential Indian technology being built around it is sovereign, voice-first, multilingual artificial intelligence.

Designing for that is not localisation applied at the end. It is the shape of the problem from the beginning, and a designer who cannot think natively in voice and in plurality is not yet equipped for the Indian public system. The twenty-two languages are not a translation cost. They are the brief. At this scale, language is not localisation. It is access.

## IV · Designing the Rails
![](/essays/img/007_05.jpg)

Population scale forces a further move, one design education almost never teaches: designing the rails rather than the train. The most powerful public systems are not applications but protocols, the shared layer on top of which thousands of other people build the actual apps. [India Stack](https://negd.gov.in/blog/india-stack-indias-digital-journey-towards-inclusive-growth/) works this way, a thin set of open rails for identity, payment and data on which a whole economy of services runs.

Designing at this layer is a strange and demanding discipline, because you are not designing an interface a citizen touches; you are designing the constraints and affordances that shape every interface a thousand other teams will build on top of you. Your decisions propagate. A good default at the protocol layer lifts a million downstream products; a careless one entrenches a harm across all of them at once. This is design at its most invisible and its most consequential, closer to legislation than to layout, and it badly needs designers who understand that the most important screen is sometimes the one you never draw.

Estonia has run this experiment at the other end of the size scale and proved the model. Its [X-Road](https://e-estonia.com/service/interoperability-services/) is a thin data-exchange layer that lets the country’s registries and services talk to one another on common rails, so a citizen gives each piece of information to the state only once. It is elegant, and it is instructive precisely because Estonia is small and relatively uniform. India is attempting the same architectural idea across a hundredfold more people and an incomparably greater spread of language, literacy and device. The rails translate across that gap; the defaults running on them do not. What India adds to the Estonian lesson is that at its scale and diversity, the hard design problem is never the protocol. It is everything the protocol assumed about the person at the end of it.

The principle underneath this is worth naming on its own: platforms set other people's defaults. A team building on shared rails rarely questions what the rails assume. If the protocol expects a smartphone, a stable address, a name in one script, every app on top inherits that expectation without anyone choosing it. Most downstream builders are busy, under deadline and reasonably trusting; they take the defaults they are given. So the few people who design the rails are, in effect, deciding on behalf of thousands of teams they will never meet, and the millions of citizens those teams will serve.

Reason from that and the duty of care at the protocol layer becomes heavier than anywhere else in the stack. A default is not a technical detail. It is a policy, written once and obeyed everywhere. The same principle sits under *The Village as a System*, where water, soil and seed are the rails of a village and every livelihood above them inherits their health or their failure, and it echoes *The Underserved Citizen*, where the weakest link is so often a default that nobody downstream thought to change.

## V · A Small Cruelty, Multiplied
![](/essays/img/007_06.jpg)

And this is where scale becomes a moral matter, not just a technical one. At population scale, everything multiplies, including cruelty. A form that quietly humiliates the person who cannot complete it humiliates a hundred million of them. A default that excludes a category excludes everyone in it, nationwide, silently. A dark pattern that would be a minor sin in a shopping app becomes, in a system a citizen cannot opt out of, a form of structural coercion.

CoWIN is the cleanest example I know of the multiplied default. The vaccination platform did something genuinely remarkable, coordinating more than a billion doses and [anchoring India’s pandemic response](https://www.undp.org/blog/indias-fight-against-pandemic-aided-successful-cowin-app) at a scale no paper system could have touched. And in its first phase it defaulted to digital-first registration, which, in a country where hundreds of millions lack a smartphone or steady data, [shut millions out](https://scroll.in/article/995776/why-the-government-loves-digital-solutions-like-cowin-though-they-exclude-millions-of-indians) of the earliest and most dangerous months, the rural, the elderly, the non-literate first. One design decision, the assumption that a citizen could register online, was executed across a billion people and became, for a vast minority, a wall. The platform was a triumph and an exclusion at the same time, by the same architecture, which is exactly what scale does: it refuses to let a default be small.

The designer of a public system at scale holds a power most designers never touch: the power to make a small kindness or a small cruelty into a national condition, simply by shipping it. That is why the aesthetic questions and the ethical questions collapse into each other here. Clarity is mercy at scale. Dignity designed into a default is dignity delivered to everyone at once. The reverse is equally true, and equally multiplied. You cannot design honestly for a billion people while pretending your choices are neutral, because at that scale there is no such thing as a neutral choice. One decision. A billion repetitions. No neutral ground.

## VI · The Billion and the One
![](/essays/img/007_07.jpg)

To design for one person is a craft. To design for a billion, without letting the billion blur into an abstraction that lets you forget any single one of them, is something closer to a discipline of the imagination.

The temptation at scale is to think in aggregates, to let the citizen dissolve into a metric and the metric into a dashboard, until the person at the far end of the rails is no longer quite real. The whole of the skill is refusing that. It is holding, at the same time, the billion and the one: the vast system and the specific woman in a specific village who will meet it on a borrowed phone in her own language on the worst day of her month, and who deserves, from you, a system designed as if she were the only user in the world.

That is the scale of the work, and the size of the responsibility. India is building, in real time and in public, the largest experiment in digital citizenship the world has seen. Whether it holds the one while it serves the billion is, in the end, a design question. It deserves to be taught as the most important one in the country. The shift Indian design education has to make is from products for markets to systems for a nation, and from designing apps to designing the rails that others build on. A student who has done the arithmetic of a billion uses once will never again call a small delay small.

So do the arithmetic before you dismiss the edge. Learn the rails, not only the apps. Design in more than one language from the first sketch. And remember the one person inside the billion, because the billion is made of nothing else.

:::brief The brief: Rations for the worker who moved (Delhi)

Students multiply before they dismiss: a one per cent failure rate across 80 crore beneficiaries is the population of a large city.

**The situation.** One Nation One Ration Card lets a migrant worker draw subsidised grain at any fair price shop in India using Aadhaar authentication. Delhi has one of the country's largest migrant workforces, and authentication failures from worn fingerprints or network drops happen at the counter, in front of a queue.

**The user who cannot leave.** A construction worker from Bihar whose fingerprints no longer read, at a ration shop in east Delhi.

**Design question.** How might a fair price shop serve a worker whose biometric fails, without turning them away or opening the door to fraud?

**What you would make.** A fallback ladder for the shop's point-of-sale device (iris, OTP to a family phone, supervised override with audit) and a shopkeeper's script. Present it as a policy-plus-interface proposal.

**Partners to approach.** Delhi's Department of Food, Supplies and Consumer Affairs, the One Nation One Ration Card team at the Department of Food and Public Distribution, unions of construction workers, and the Delhi Rozi Roti Adhikar Abhiyan.

**As a teaching brief.** An 8-week studio. Weeks 1 to 2: students do the arithmetic of failure rates and visit ration shops in migrant neighbourhoods. Weeks 3 to 5: they design the fallback ladder for the point-of-sale device and the shopkeeper's script. Weeks 6 to 8: they write the policy note that would make the override legal and auditable.

:::

If you are designing for everyone at once, and refusing to forget the one, I would be glad to hear from you. Write to me at [vibhav.ux8@gmail.com](mailto:vibhav.ux8@gmail.com).

## Sources
**Scale of India's digital public infrastructure.** BCG, *UPI: The Global*

**CoWIN and the digital divide.** LiveLaw, "Digital divide will have serious implications on right to equality and health: Supreme Court on CoWIN portal," 2 June 2021 ([livelaw.in](https://www.livelaw.in/top-stories/supreme-court-cowin-portal-digital-divide-covid-vaccine-175103)).

*Benchmark for Digital Payments* ([bcg.com](https://www.bcg.com/publications/2025/india-upi-the-global-benchmark-for-digital-payments)); Aadhaar generation figures

([biometricupdate.com](https://www.biometricupdate.com/202407/india-reports-1-38b-aadhaar-numbers-generated)); RBI on DPI and the economy ([Business Insider](https://businessinsider.in/india/news/indias-digital-public-infrastructure-is-transforming-countrys-economic-landscape-notes-rbi/articleshow/112107245.cms)).

**India Stack.** National e-Governance Division, “India Stack: India's Digital

Journey” ([negd.gov.in](https://negd.gov.in/blog/india-stack-indias-digital-journey-towards-inclusive-growth/)).

**Language technology as public infrastructure.** Bhashini and the National

Language Translation Mission, Office of the Principal Scientific Adviser

([psa.gov.in](https://psa.gov.in/natural-language-translation)); UNICEF on Bhashini ([unicef.org](https://www.unicef.org/digitalimpact/bhashini-ai-making-languages-more-accessible-digital-technology)).

**Seeing like a state.** James C. Scott on legibility, high modernism and the

local knowledge (*mētis*) such schemes erase ([overview](https://en.wikipedia.org/wiki/Seeing_Like_a_State)).

**CoWIN, triumph and exclusion.** The platform’s scale ([UNDP](https://www.undp.org/blog/indias-fight-against-pandemic-aided-successful-cowin-app)) and its digital-

first exclusion of millions ([Scroll.in](https://scroll.in/article/995776/why-the-government-loves-digital-solutions-like-cowin-though-they-exclude-millions-of-indians)).

**Estonia’s X-Road.** The data-exchange layer as public rails ([e-estonia.com](https://e-estonia.com/service/interoperability-services/)).

*Figures are current as of 2026 and cited; the argument and interpretation*

*are the author's own.*
