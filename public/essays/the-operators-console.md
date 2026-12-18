## I · The Console
![](/essays/img/006_01.jpg)

There is a person who sits at a console in a room most of us will never enter, doing work most of us are glad someone is doing, on a tool that somebody designed and almost nobody thought hard about.

An operator in law enforcement, in an emergency response centre, in the machinery of national security. The screen before them is dense with consequence. A missed detail is not a dropped conversion; it is a lead that dies, a warning that does not go out, a person not found in time, or, on the other side of the same coin, a wrong call that falls on someone who did nothing. The stakes run in both directions, and the operator holds them for a nine-hour shift and comes back tomorrow to hold them again.

I have spent much of my working life designing for that operator, usually without being allowed to sit beside them, because the nature of the work keeps the designer at a distance. This essay is about what it means to design well for the person at the sharp end, and about the thing most writing on the subject leaves out: that designing for power carries a conscience, and the good version of this work knows it.

## II · No Time, No Second Tool
![](/essays/img/006_02.jpg)

Start with what makes this room different from every consumer product ever shipped. The operator cannot leave. There is no competitor a tap away, no better app to switch to, no second door out of the room. The tool they were given is the tool, and they will use it whether it is good or not, because the job requires it. Feedback, the lifeblood of ordinary product design, barely exists here; there are few channels to carry a complaint out of a secure environment, and little time in the work to raise one. The operator absorbs the friction silently, the way people absorb the flaws of things they cannot change.

And they use it under load. Not the mild load of a busy afternoon, but the specific pressure of a decision that matters, taken with incomplete information, often at an hour when the body wants to be asleep. A tool that is merely acceptable in a calm demo can become dangerous at three in the morning in the ninth hour of a shift, when attention narrows and the wrong control sits one pixel from the right one. Designing for that state, rather than for the demo, is most of the job. Design for the demo, and it fails in the field. Design for the field, and the demo takes care of itself.

## III · The Weight on the Screen
![](/essays/img/006_03.jpg)

This is where human factors stops being a nice-to-have and becomes the whole discipline, and it is a mature science, not a matter of taste. The control-room literature has a precise vocabulary for the ways a console fails its operator. There is the problem of [operator capacity](https://www.abb.com/gb/en/areas/automation/solutions/control-rooms/articles/enhance-operator-capacity), the hard ceiling on how much a human can hold and track at once. There is [alarm management](https://www.taylorfrancis.com/chapters/oa-edit/10.1201/9781003741824-15/alarm-management-houda-briwa-maria-chiara-leva-stig-ole-johnsen-anders-madsen), a field that exists because consoles which cry wolf at everything train the operator to ignore the one alarm that matters, a failure mode written into the record of industrial disasters. And there is situational awareness, the operator's live model of what is happening, which a badly built interface quietly corrodes until the person is looking at everything and seeing nothing.

The record has a founding example. At [Three Mile Island](https://en.wikipedia.org/wiki/Three_Mile_Island_accident) in 1979, as the reactor slid toward meltdown, the control room lit up with on the order of a hundred alarms at once, many unranked, some printing minutes behind the event they described. The operators were not short of information. They were drowning in it, with no way the design offered to tell the one signal that mattered from the noise crowding it. A console that showed everything showed nothing, and the near-catastrophe that followed was written as much in the interface as in the plumbing.

The core idea beneath all of it is simple and unforgiving: the human at the sharp end has a fixed and knowable set of limits, of attention, of memory, of reaction under stress, and the tool either respects those limits or breaks against them. A console that shows everything shows nothing. A workflow that demands the operator hold six things in their head has already failed, because under load the human mind holds about three. Clarity here is not an aesthetic preference. It is a safety property. The hierarchy of a screen, the order in which the eye is led, the single most important thing made unmissable, the alarm that fires only when it means something, these are the difference between a tool that lightens the load and one that piles onto it.

Lisanne Bainbridge named the deeper trap in 1978 in a paper called [the ironies of automation](https://en.wikipedia.org/wiki/Ironies_of_Automation), and four decades on it has not aged. The more of an operator’s work you automate, she argued, the more critical and the more difficult the shrinking human part becomes. The machine takes the routine and leaves the person the rare, the strange, the emergency, exactly the moments that demand the most skill, while giving them less and less ordinary practice at staying sharp. A console built as if the human were a backup to the automation has the logic backwards. The human is the part that must cope when the automation reaches the edge of what it was built for, and the interface either keeps them in the loop well enough to cope or quietly ensures they cannot.

None of this is glamorous, and none of it photographs well for a portfolio. It is the unshowy craft of making the right action the obvious one, the dangerous action deliberately harder, the critical signal impossible to miss. It is designed for the worst moment, not the average one. And it is, done properly, some of the most consequential interface work there is.

Under all of that runs a second principle, and it is the reason clarity is a safety property: under stress, people take the easy path. When load and fear rise, deliberate reasoning is the first thing to go. What remains is habit and the path of least effort: the default, the nearest button, the option already highlighted, the alarm one has learned to dismiss. That is not a failing of the operator. It is how human attention behaves under pressure, in a control room in 1979 and in a war room tonight. So at three in the morning, the operator will do whatever the screen makes easiest.

Reason from that and a console's design becomes a set of decisions about what will happen when no one is thinking clearly. Make the safe action the easiest one. Make the dangerous action cost an extra, deliberate step. The same principle runs under *The User Who Cannot Leave*, where the serious powers learned to bend the machine rather than the human, and under *Designing Trust in Health*, where a frightened reader takes whatever path the page makes simplest, whether or not it is the right one.

## IV · The Conscience of the Console
![](/essays/img/006_04.jpg)

Now the part the field prefers not to dwell on. To design for the operator is to design for power, and power designed well is more effective, which means the designer's choices are never neutral. A cleaner interface for a powerful tool is a more usable powerful tool. This is not a reason to refuse the work. The state has legitimate and necessary functions, and the officer trying to find a missing child or stop a real harm deserves tools that do not fight them. But it is a reason to do the work with your eyes open, and to carry into the room a second duty alongside clarity: conscience.

In practice this means the designer of a high-power system is also, whether they accept it or not, a designer of its restraints. The audit trail that records who looked at what. The friction placed deliberately in front of an irreversible or rights-affecting action, so that it cannot be done absent-mindedly. The scope shown honestly rather than hidden. The default that protects the person on the other side of the screen unless there is a specific and accountable reason to override it. These are design decisions, and they are where a conscience actually lives in this domain, not in a mission statement but in a confirmation dialog and a logged action. A designer who builds only for the operator's speed, and never for the restraint a free society requires of its powerful instruments, has done half the job and the easier half.

I want to put the hardest objection to my own argument here, because it is the one that keeps me honest. Madeleine Clare Elish has shown how often the human at the controls of a powerful automated system becomes what she calls a [moral crumple zone](https://papers.ssrn.com/abstract=2757236): the part that absorbs the blame when the system as a whole fails, precisely because a person was nominally in charge. The uncomfortable implication is that the audit trail I just praised can cut both ways. A log that records who looked and who clicked is a record of accountability, yes, but it is also a mechanism for routing responsibility down to the operator in the chair and away from the people who designed the system, set its incentives, and are nowhere in the log. Conscience in this work is not satisfied by making the operator traceable. It has to reach the designer and the commissioner too, or it is just a better way of deciding whom to punish. Power in the console. Conscience in the design. Both have to be built.

:::principles From first principles: A better tool amplifies every use of it
Set aside whether a given use of state power is good or bad, and ask what design does to power at all. Four facts remain.

1. A tool turns a person's intention into an effect. It does not choose the intention.
2. Good design shortens the distance between intention and effect. Fewer steps, less effort, less delay.
3. That shortening applies to every intention the tool can carry: the right search and the wrong one, the justified action and the abusive one.
4. So making a powerful tool more usable makes its misuse easier too, unless something in the design treats the two differently.

Rebuild from these and the designer's job at the console has two halves that cannot be separated. The first is clarity: remove every needless obstacle between the operator and the right action. The second is restraint: place deliberate, visible friction in front of the actions that can harm a citizen, and keep a record that someone else can read later.

An audit trail, a second approval, a reason that must be typed before a sensitive record opens: these are not failures of usability. They are the half of the design that remembers the person on the other side of the screen.

:::
## V · Clarity as a Duty
![](/essays/img/006_05.jpg)

So the standard I would hold this work to is higher than usability, and it has two halves that must be carried together.

The first half is clarity as a duty to the operator: a tool that respects their limits, lightens their load, makes the right move obvious and the error hard, and treats their attention as the precious and finite thing it is. The second half is restraint as a duty to everyone else: an instrument whose power is legible, logged, and bounded, that makes misuse harder rather than easier, and that never mistakes the operator's convenience for the only value in the room.

![](/essays/img/006_06.jpg)

A designer who holds only the first half builds efficient instruments with no conscience. A designer who holds only the second builds ethical systems no operator can actually use, which help no one. The craft is holding both, and it is genuinely hard, which is exactly why it deserves serious designers and a serious education, rather than being left, as it too often is, to whoever happened to be available. This is work that deserves its own studio in a design school: control rooms, cognitive load, alarm design and the ethics of power, taught together, by people who have sat at the console.

:::case Case study: The Hawaii false missile alert, 13 January 2018

At 8.08 in the morning on 13 January 2018, every phone in Hawaii received an alert: "Ballistic missile threat inbound to Hawaii. Seek immediate shelter. This is not a drill." There was no missile. The alert had been sent by an operator at the state's emergency management agency during a shift-change drill. Military officials confirmed within two minutes that there was no launch, but the correction did not reach the public for 38 minutes.

Accounts differ on what the operator believed, and he later said he thought the attack was real. But the state's own review cited "poor computer software design" alongside management failures. The live and test options sat close together in a list of other alert types, the confirmation step was routinely clicked through, and there was no prepared message for a false alarm. Afterwards the agency added a false-alarm option, required two people to send any alert, and made cancellation possible within seconds.

A console that makes the catastrophic action as easy as the routine one is not neutral. Clarity on such a screen is not polish. It is a duty to everyone outside the room.

:::

## VI · The Person on Both Sides
![](/essays/img/006_07.jpg)

There are two people at every console. The operator in the chair, and the citizen on the other side of the screen who may never know the console exists. Most design for this domain remembers the first and forgets the second. The whole of what I am arguing is that you have to design for both, because a tool of state power that serves its operator well and its public badly is not a well-designed tool. It is a dangerous one that happens to be usable.

India runs a version of this at national scale, and it makes the two-sided nature of the console concrete. [Dial 112](https://www.mha.gov.in/en/commoncontent/emergency-response-support-system-erss), the Emergency Response Support System built out across the states, puts a single short number in front of a citizen in trouble and a dispatcher at a computer-aided console behind it. Every design decision at that console serves two people who never meet: the frightened caller who needs help to arrive, and the dispatcher who must read a chaotic situation through a thin pipe of information and commit scarce resources on it. Build only for the dispatcher’s throughput and you get a system that closes tickets briskly and fails callers it never quite understood. Build for both and you get something closer to what an emergency line is for. The console is the same object seen from two sides, and only a design that holds both sides at once deserves the name.

The person who cannot leave is not only the operator bound to the console. It is also, more quietly, the citizen bound by what the console can do. To design honestly here is to keep both of them in mind at once, and to build for the second even though they will never file a review, never switch away, and never know your name. That is the conscience of the console, and it is the part of this work I would most want to teach. The shift is from interface polish to operational clarity, and from neutrality to responsibility.

So sit with an operator through a full shift. Count the alarms. Notice where the wrong button sits one pixel from the right one. Then redesign for the worst hour, and ask, at every decision, who stands on the other side of the screen.

:::brief The brief: The control room on a crowded night (Delhi)

A simulation studio: students run a tabletop exercise of a crowded night, then design the console that would have helped. It teaches situational awareness and alarm fatigue, the Hawaii lesson from the other side.

**The situation.** Delhi hosts some of India's largest crowds: Republic Day, the Ramlila grounds, Chhath ghats on the Yamuna, New Year in Connaught Place. Police control rooms watch CCTV, wireless traffic and 112 calls at once, and crowd crushes build in minutes.

**The user who cannot leave.** The control room operator on a twelve-hour shift, and the person in the crowd who cannot move in any direction.

**Design question.** How might a control room see crowd pressure building, and act on it, before it becomes a crush?

**What you would make.** An operator console that fuses density signals, 112 calls and field reports into one view, with a clear escalation ladder and a single, unmistakable action for "stop the inflow".

**Partners to approach.** Delhi Police's control room and crowd-management units, the Delhi Disaster Management Authority, the National Disaster Management Authority's crowd-management guidelines team, and organisers of large events in Delhi.

**As a teaching brief.** A 10-week simulation studio. Weeks 1 to 3: students study public reports of crowd crushes and build a tabletop model of one crowded night. Weeks 4 to 6: they run it with volunteers and record when operators noticed the danger. Weeks 7 to 10: they design the console and run the night again to see whether the warning comes earlier.

:::

If you build the instruments of consequence, and carry their conscience, I would be glad to hear from you. Write to me at [vibhav.ux8@gmail.com](mailto:vibhav.ux8@gmail.com).

## Sources
**Control-room human factors and operator capacity.** ABB, “How to

enhance operator capacity: human factors and ergonomics” ([abb.com](https://www.abb.com/gb/en/areas/automation/solutions/control-rooms/articles/enhance-operator-capacity)).

**Alarm management.** Briwa, Leva, Johnsen & Madsen, “Alarm

Management”, in *Human Factors for Design, Operation and Maintenance*

(Taylor & Francis, open access) ([taylorfrancis.com](https://www.taylorfrancis.com/chapters/oa-edit/10.1201/9781003741824-15/alarm-management-houda-briwa-maria-chiara-leva-stig-ole-johnsen-anders-madsen)).

**Human Systems Integration.** On designing to human limits of attention and

workload, the MANPRINT / Human Systems Integration tradition (US Army)

([army.mil](https://www.army.mil/article/125592/manprint_program_integrates_human_element)); situational-awareness research in control-room design

([osti.gov](https://www.osti.gov/servlets/purl/1592349)).

**The ironies of automation.** Lisanne Bainbridge on why automating an

operator’s work makes the residual human role harder, not easier

([overview](https://en.wikipedia.org/wiki/Ironies_of_Automation)).

**The moral crumple zone.** Madeleine Clare Elish on how human operators

absorb blame for system-level failure ([SSRN preprint](https://papers.ssrn.com/abstract=2757236)).

**Alarm flood at Three Mile Island.** The 1979 control-room failure as an

interface failure ([Three Mile Island accident](https://en.wikipedia.org/wiki/Three_Mile_Island_accident)).

**Dial 112 / ERSS.** India’s Emergency Response Support System, Ministry of

Home Affairs ([mha.gov.in](https://www.mha.gov.in/en/commoncontent/emergency-response-support-system-erss)).

**Hawaii false missile alert.** Wikipedia, "2018 Hawaii false missile alert," citing the FCC report of 30 January 2018 and the state's internal review ([wikipedia.org](https://en.wikipedia.org/wiki/2018_Hawaii_false_missile_alert)).

*The design argument is the author's own, and keeps all operational detail*

*out; it discusses the ethics of the domain in principle, not any specific*

*system.*
