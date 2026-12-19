// Canon I essays by Vibhav Kamat, converted from the author's PDFs.
// Figures live in public/blog/<slug>/.
// Text blocks use light inline markup: *italic*, **bold** and [text](url).
import type { BlogPost } from './blog';

export const canonPosts: BlogPost[] = [
  {
    "id": "canon-001",
    "title": "The User Who Cannot Leave",
    "excerpt": "On designing for law enforcement, national security and the public systems no one can leave.",
    "date": "December 18, 2026",
    "readTime": "21 min read",
    "tags": [
      "Public Systems",
      "LEA & Defence",
      "Human Factors"
    ],
    "category": "LEA & Defence",
    "slug": "the-user-who-cannot-leave",
    "image": "/blog/the-user-who-cannot-leave/cover.jpg",
    "content": [
      {
        "id": "tuwcl-001",
        "type": "text",
        "content": "*Part 1: Understanding the problem and the institution*"
      },
      {
        "id": "tuwcl-002",
        "type": "heading",
        "content": "I. The Room With No Designer",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl-003",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-01.webp",
        "metadata": {
          "alt": "An empty office: a desk with a computer facing a closed door"
        }
      },
      {
        "id": "tuwcl-004",
        "type": "text",
        "content": "An investigator sits before a screen he is not free to look away from. It is late. The work will not keep until morning. There is no better version of the tool within reach, no competitor a tap away, no second door out of the room. The job is done on what is there, or it is not done at all."
      },
      {
        "id": "tuwcl-005",
        "type": "text",
        "content": "He belongs to a category of human being that the design profession has seldom considered on its own terms: the user who cannot leave."
      },
      {
        "id": "tuwcl-006",
        "type": "text",
        "content": "Consider the citizen waiting for a pension, the nurse working through a night shift, the clerk navigating an administrative system, the soldier in an operations room. Their circumstances are different, their freedoms constrained in different ways. Yet they share a relationship with the systems before them. The quality of those systems is not something they are free to negotiate through choice. They must absorb whatever has been built."
      },
      {
        "id": "tuwcl-007",
        "type": "text",
        "content": "A poorly designed system does not necessarily lose these users. It loses their time, their attention, their confidence and, sometimes, something considerably more precious. The institution may continue to function while the human being quietly carries the cost of its deficiencies. And because the institution continues to function, the deficiency can remain invisible."
      },
      {
        "id": "tuwcl-008",
        "type": "text",
        "content": "I came to understand this condition through the work itself. In the projects I encountered, almost every sprint began with an exaltation of what artificial intelligence could do. Its capabilities were discussed with enthusiasm, its possibilities mapped, its engineering challenges taken seriously. What received considerably less attention was the environment into which this intelligence would eventually be introduced, and the human being who would have to work with it."
      },
      {
        "id": "tuwcl-009",
        "type": "text",
        "content": "We knew more about the capabilities of the machine than we did about the circumstances of the person it was meant to serve."
      },
      {
        "id": "tuwcl-010",
        "type": "text",
        "content": "Access to the operational environment, and to the people who inhabited it, was largely a privilege of leadership. For the designer, whose craft depends upon understanding the human at work, that understanding had to be assembled indirectly. The process was engineering-led, and the realities of the user's world often entered it only after a demonstration had gone badly enough for the client to insist upon them."
      },
      {
        "id": "tuwcl-011",
        "type": "text",
        "content": "*Research arrived as correction rather than discovery.*"
      },
      {
        "id": "tuwcl-012",
        "type": "text",
        "content": "By then, assumptions had hardened into architecture. Engineering effort had been committed. The question was no longer what ought to be built, but how much of what had been built could be made to fit."
      },
      {
        "id": "tuwcl-013",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-02.webp",
        "metadata": {
          "alt": "Diagram: when knowledge enters the sprint. Engineering-led pattern (AI capability, engineering commitment, demonstration, user research as correction) versus a human-centred alternative (environment and people, requirements and evidence, engineering and prototype, validation with users)",
          "caption": "Illustrative contrast based on the author’s experience and proposed alternative; not a measured project timeline."
        }
      },
      {
        "id": "tuwcl-014",
        "type": "text",
        "content": "I do not recount this as an argument against engineering or the promise of artificial intelligence. What concerned me was the order in which knowledge entered the room. We began with what the machine could do and discovered, sometimes painfully late, what the human needed it to do."
      },
      {
        "id": "tuwcl-015",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-03.webp",
        "metadata": {
          "alt": "Control room — sustained attention and time-critical decisions",
          "caption": "Control room — sustained attention and time-critical decisions · Conceptual illustration"
        }
      },
      {
        "id": "tuwcl-016",
        "type": "text",
        "content": "*The user could not leave the room. The designer could not enter it.*"
      },
      {
        "id": "tuwcl-017",
        "type": "text",
        "content": "The absence of an alternative is not merely a condition of use. It is a condition of power. And power creates obligation."
      },
      {
        "id": "tuwcl-018",
        "type": "text",
        "content": "This essay is concerned with that obligation: what it means for the designer, what it demands of the institution, and what it might mean for a society increasingly dependent upon systems that many of its people cannot leave."
      },
      {
        "id": "tuwcl-019",
        "type": "heading",
        "content": "II. The Sovereign and the Bound",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl-020",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-04.webp",
        "metadata": {
          "alt": "Two figures: one with many possible paths radiating outward, one with a single fixed path"
        }
      },
      {
        "id": "tuwcl-021",
        "type": "text",
        "content": "Name the condition once, and you begin to see it everywhere. The citizen at a government counter with no second office to carry a pension to. The clerk who will spend eight hours a day with a system they had no part in choosing. The soldier in an operations room. The farmer meeting the state through a form drawn up by people who never pictured him."
      },
      {
        "id": "tuwcl-022",
        "type": "text",
        "content": "Their captivity is not identical. One is bound by necessity, another by employment, another by duty, another by the urgency of the moment itself. Nor is the distinction absolute: a person may have an alternative in principle that is beyond their practical means. What matters is whether they can meaningfully exercise it."
      },
      {
        "id": "tuwcl-023",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-05.webp",
        "metadata": {
          "alt": "Exit and voice: one person walks out through an open door, another speaks in front of a barred door"
        }
      },
      {
        "id": "tuwcl-024",
        "type": "text",
        "content": "There is a precise language for this, and it comes from outside design. In 1970, the economist Albert Hirschman examined how people respond when the organisations upon which they depend begin to fail them. They can exit: withdraw their custom, membership or participation. Or they can exercise voice: remain within the relationship and attempt to change it. Loyalty complicates both, sometimes sustaining the willingness to speak, sometimes delaying departure. [1]"
      },
      {
        "id": "tuwcl-025",
        "type": "text",
        "content": "Much of commercial design operates within the discipline of exit. A dissatisfied person may abandon a product. When sufficiently repeated, departure becomes visible to the organisation. Revenue declines, competitors gain ground, and the quality of the experience becomes a matter of commercial consequence. The mechanism is imperfect and the freedom it promises is not equally available to everyone. But it establishes a relationship between experience and institutional fortunes."
      },
      {
        "id": "tuwcl-026",
        "type": "text",
        "content": "In compulsory systems, that relationship is weaker. The investigator returns to the same console. The clerk logs into the same application. The citizen returns to the same counter. Their continued presence tells us remarkably little about the quality of their experience."
      },
      {
        "id": "tuwcl-027",
        "type": "text",
        "content": "*Usage is not endorsement. Retention is not loyalty. Compliance is not consent.*"
      },
      {
        "id": "tuwcl-028",
        "type": "text",
        "content": "This is a blind spot for a profession accustomed to measuring adoption, engagement and retention. High engagement may represent unnecessary labour. Repeated visits may indicate an unresolved problem. The absence of complaints may tell us little more than that complaining has become futile. The institution records activity. The human being absorbs difficulty."
      },
      {
        "id": "tuwcl-029",
        "type": "heading",
        "content": "The missing mechanism",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-030",
        "type": "text",
        "content": "Where exit is unavailable, voice becomes particularly important. But voice is not simply an opportunity to speak. It is the existence of a mechanism through which speaking can have a consequence. A complaint that disappears into an inbox, an error that cannot be contested, a suggestion that reaches nobody empowered to act: these are appearances of voice, not its substance."
      },
      {
        "id": "tuwcl-031",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-06.webp",
        "metadata": {
          "alt": "Diagram: voice becomes consequential. Express a difficulty, recognise and record the issue, assign authority to act, correct and communicate, with a route back for clarification and challenge",
          "caption": "A conceptual feedback mechanism: recognition, action and correction, rather than a reporting channel alone."
        }
      },
      {
        "id": "tuwcl-032",
        "type": "text",
        "content": "Those who commission a public system, those who build it and those who must use it frequently occupy different positions, with different access to knowledge and different measures of success. The procurement is completed. The software is delivered. The demonstration succeeds. The work of living with the system begins somewhere else."
      },
      {
        "id": "tuwcl-033",
        "type": "text",
        "content": "The designer cannot know everything the user knows, nor should the designer presume to speak permanently on their behalf. The greater responsibility is to build the conditions under which the user's experience can become consequential. A well-designed compulsory system must be capable of listening, recognising its failures and being corrected by those who encounter them."
      },
      {
        "id": "tuwcl-034",
        "type": "heading",
        "content": "The obligation curve",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-035",
        "type": "text",
        "content": "Every designer owes a human being a fundamental standard of care. The availability of a competing product does not diminish that responsibility. But dependency adds something to it. Where a person cannot meaningfully leave, the institution acquires an additional obligation. Where the consequences of failure are grave, the demand for rigour intensifies. Where the person cannot challenge the system, the duty to construct mechanisms of correction becomes greater still."
      },
      {
        "id": "tuwcl-036",
        "type": "text",
        "content": "Three questions should precede the design of any consequential system: Can the person leave? What happens to them if the system fails? Can they challenge what the system does?"
      },
      {
        "id": "tuwcl-037",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-07.webp",
        "metadata": {
          "alt": "Chart: design obligation falls as meaningful exit increases, above a floor of universal ethical responsibility; the curve sits higher where consequence is high or voice restricted",
          "caption": "Figure 1. The obligation curve. Illustrative, normative relationships; not measured or calibrated. Consequence and restricted voice may increase responsibility even where exit exists."
        }
      },
      {
        "id": "tuwcl-038",
        "type": "text",
        "content": "A tedious internal form and a radiation-therapy machine may both be compulsory for their operators, but the consequences of failure are profoundly different. A pension portal and an entertainment application may both be digital products, but the dependency upon them is not comparable. A system that permits an erroneous decision to be challenged is different, in a fundamental moral sense, from one that renders the decision final."
      },
      {
        "id": "tuwcl-039",
        "type": "text",
        "content": "Call this the obligation curve: not a mathematical law, but a way of locating design responsibility within the actual conditions of a human life. It asks us to look beyond the interface towards the relationship of power within which the transaction takes place. The question is not simply whether a system is easy to use. It is whether the system is worthy of the dependency it demands."
      },
      {
        "id": "tuwcl-040",
        "type": "heading",
        "content": "When the system becomes the authority",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-041",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-08.webp",
        "metadata": {
          "alt": "Diagram: system assertion leads to institutional action, which leads to human consequence"
        }
      },
      {
        "id": "tuwcl-042",
        "type": "text",
        "content": "The British Post Office's Horizon scandal illustrates what happens when these conditions converge. Subpostmasters were required to use an accounting system whose records could be used against them. Discrepancies appeared that they struggled to explain. In 2019 the High Court examined defects in Horizon and their potential to produce apparent accounting shortfalls. [2]"
      },
      {
        "id": "tuwcl-043",
        "type": "text",
        "content": "The trouble extended beyond software defects to the institution surrounding the software and the weight it gave to the testimony of the people who encountered those defects. The machine's account of reality acquired greater authority than the human being's. The consequences reached into livelihoods, families, reputations and justice."
      },
      {
        "id": "tuwcl-044",
        "type": "text",
        "content": "No redesign of a screen, by itself, could have resolved such a failure. What was missing was a larger architecture of accountability: the ability to inspect, question, investigate and correct what the system asserted. This lesson grows more important as artificial intelligence enters public administration. The sophistication of a machine must never render its assertions beyond question merely because the person subject to them has no alternative."
      },
      {
        "id": "tuwcl-045",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-09.webp",
        "metadata": {
          "alt": "Police station — concurrent tasks and public interaction",
          "caption": "Police station — concurrent tasks and public interaction · Conceptual illustration"
        }
      },
      {
        "id": "tuwcl-046",
        "type": "heading",
        "content": "From first principles",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-047",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-10.webp",
        "metadata": {
          "alt": "A citizen and an official in conversation inside a long institutional corridor"
        }
      },
      {
        "id": "tuwcl-048",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-11.webp",
        "metadata": {
          "alt": "Diagram: make failure visible, understand impact, assign responsibility, deliver correction"
        }
      },
      {
        "id": "tuwcl-049",
        "type": "text",
        "content": "For a system to improve, failure must become visible, its consequences understood, responsibility assigned and correction delivered. Remove those conditions and a system can remain profoundly inadequate while appearing entirely functional to the institution operating it."
      },
      {
        "id": "tuwcl-050",
        "type": "text",
        "content": "The work of design is to build a relationship between human experience and institutional learning. Go looking for the difficulty no churn rate will report, the error no adoption metric will reveal, and the human cost that never enters the balance sheet. Then build the means by which that knowledge can continue to reach the institution long after the designer has left."
      },
      {
        "id": "tuwcl-051",
        "type": "text",
        "content": "*Exit may be the consumer's power. Voice must become the bound user's right.*"
      },
      {
        "id": "tuwcl-052",
        "type": "heading",
        "content": "III. The Harder Room",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl-053",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-12.webp",
        "metadata": {
          "alt": "Designing for the consumer market (a dense crowd of users) versus the public interest (a few users)",
          "caption": "Conceptual illustration; not a quantitative comparison."
        }
      },
      {
        "id": "tuwcl-054",
        "type": "text",
        "content": "The user cannot leave the room. The designer cannot enter it."
      },
      {
        "id": "tuwcl-055",
        "type": "text",
        "content": "In the years I have spent designing for these rooms, or as near to them as their work allows, I have come to appreciate the complexity of understanding environments that afford limited access by the very nature of what they guard. The restrictions are frequently necessary. An investigator cannot open a sensitive case to satisfy the curiosity of a designer. An intelligence officer cannot disclose an operational procedure simply because someone needs to understand a workflow."
      },
      {
        "id": "tuwcl-056",
        "type": "text",
        "content": "*Security is not an inconvenience to be designed around. It is one of the conditions of the design itself.*"
      },
      {
        "id": "tuwcl-057",
        "type": "text",
        "content": "And yet the absence of access does not diminish the obligation to understand."
      },
      {
        "id": "tuwcl-058",
        "type": "text",
        "content": "If anything, it increases it."
      },
      {
        "id": "tuwcl-059",
        "type": "heading",
        "content": "The asymmetry of knowledge",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-060",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-13.webp",
        "metadata": {
          "alt": "Diagram: commissioner purpose, engineer capability and operator actual work, which the designer integrates"
        }
      },
      {
        "id": "tuwcl-061",
        "type": "text",
        "content": "Those who commission the system may understand its strategic purpose. Those who engineer it understand its technological possibilities. Those who operate it understand the reality of the work. Those who design it must somehow bring these different forms of knowledge together. But the designer is frequently the person with the least direct access to the last of them."
      },
      {
        "id": "tuwcl-062",
        "type": "text",
        "content": "Artificial intelligence has made this imbalance particularly visible. It is possible to spend weeks discussing what a machine can recognise, classify, correlate or generate without spending an hour understanding the conditions under which a human being will interpret its output."
      },
      {
        "id": "tuwcl-063",
        "type": "text",
        "content": "The technology is known in extraordinary detail. The human is known in outline. And it is the human who will eventually be asked to reconcile the two."
      },
      {
        "id": "tuwcl-064",
        "type": "text",
        "content": "The difficulty is not that engineering knows too much. It is that the institution has not made the acquisition of human knowledge equally fundamental. Understanding the user must cease to be a privilege of organisational position and become an authorised professional responsibility."
      },
      {
        "id": "tuwcl-065",
        "type": "heading",
        "content": "The craft of proxies",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-066",
        "type": "text",
        "content": "What does a designer do when direct observation is not possible? Much of the work becomes a craft of proxies."
      },
      {
        "id": "tuwcl-067",
        "type": "text",
        "content": "We reconstruct the environment from what can legitimately be shared. We role-play the work ourselves, discovering through the inadequacy of our performance how much we have yet to understand. We seek the former investigator, the retired operator, the domain specialist who carries something of the room in their memory. They may understand which interruption matters, which warning is routinely ignored and which apparently insignificant delay becomes intolerable when repeated through a shift."
      },
      {
        "id": "tuwcl-068",
        "type": "text",
        "content": "There is a distinction between the prescribed work, which an institution believes its people do, and the actual work, which those people must do to keep it functioning. Much of the most valuable knowledge resides in the distance between them."
      },
      {
        "id": "tuwcl-069",
        "type": "text",
        "content": "But a proxy is not the person. A reconstruction is not the room. A simulation is not the event. A former operator may remember a world that has since changed. A domain expert may describe an ideal procedure rather than an everyday one. A designer may reproduce a task's sequence without experiencing its pressure."
      },
      {
        "id": "tuwcl-070",
        "type": "text",
        "content": "The craft of proxies demands the discipline of distinguishing what has been observed, what has been reported, what is established by relevant research, what has been inferred and what remains unknown. These are distinct sources of knowledge, not a universal ranking of reliability. A responsible designer makes their limits visible."
      },
      {
        "id": "tuwcl-071",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-14.webp",
        "metadata": {
          "alt": "A dashed outline of a person beside a real person, joined by an approximately-equal sign"
        }
      },
      {
        "id": "tuwcl-072",
        "type": "heading",
        "content": "Reconstructing the room",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-073",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-15.webp",
        "metadata": {
          "alt": "Diagram: work and purpose, human capabilities, conditions and constraints, leading to the interface as one instrument"
        }
      },
      {
        "id": "tuwcl-074",
        "type": "text",
        "content": "Where direct observation is limited, the accumulated science of human performance becomes especially important. Working memory is limited; interruptions can disrupt thought, and fatigue can affect judgement. [3] These are not discoveries every project must make independently. They are part of the inheritance of the profession."
      },
      {
        "id": "tuwcl-075",
        "type": "text",
        "content": "The challenge is to combine established knowledge with contextual evidence. Intuition says that something feels right. Informed inference asks what is known about the person, what is known about the environment, what assumptions connect the two, and how those assumptions might be tested."
      },
      {
        "id": "tuwcl-076",
        "type": "text",
        "content": "Over time, I have come to think of the work as a reconstruction of the room before it becomes a reconstruction of the interface. First understand the purpose of the work and what constitutes a good outcome. Then examine its conditions: the information available, the interruptions, the pressures, the authority the person possesses and where that authority ends. Finally, consider the consequences of error, including who carries the cost when either the person or the system is wrong."
      },
      {
        "id": "tuwcl-077",
        "type": "text",
        "content": "Only then does the question of the interface begin to acquire its proper shape. A console may be beautifully organised and still fail because information arrives too late. An intuitive application may fail because its operator has no authority to act. An intelligent system may produce impressive recommendations without enabling a person to establish when they deserve trust. The screen is not the environment. It is one instrument within it."
      },
      {
        "id": "tuwcl-078",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-16.webp",
        "metadata": {
          "alt": "Table: five stages of reconstructing the room. 1 Understand purpose, environment and people. 2 Identify consequences, affected people and assumptions. 3 Use authorised proxies and established human science. 4 Prototype and simulate; document uncertainty. 5 Validate where permitted and establish correction",
          "caption": "Figure 2. Proposed iterative methodology. Validation feeds back into earlier stages."
        }
      },
      {
        "id": "tuwcl-079",
        "type": "heading",
        "content": "The discipline of uncertainty",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-080",
        "type": "text",
        "content": "A polished prototype can make an assumption look like a conclusion. The danger is particularly acute when the people evaluating the prototype are not those who will depend upon it."
      },
      {
        "id": "tuwcl-081",
        "type": "text",
        "content": "Which decisions are supported by direct evidence? Which are grounded in human-factors research? Which depend upon expert testimony? Which remain hypotheses? This is a question of प्रमाण (*pramāṇa*), the grounds of valid knowledge. [28] A design decision must carry an account of its evidentiary basis and the validation it still requires."
      },
      {
        "id": "tuwcl-082",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-17.webp",
        "metadata": {
          "alt": "Crime scene — observation, documentation and uncertainty",
          "caption": "Crime scene — observation, documentation and uncertainty · Conceptual illustration"
        }
      },
      {
        "id": "tuwcl-083",
        "type": "text",
        "content": "Where access permits, the reconstruction must eventually meet the real environment. Where it does not, the limits of validation must be acknowledged and other authorised means of detecting and correcting failure established. A simulation can reduce uncertainty. It cannot abolish it."
      },
      {
        "id": "tuwcl-084",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-18.webp",
        "metadata": {
          "alt": "Diagram: the discipline of uncertainty. Observed, reported, established, inferred and unknown sources feed into documenting the basis of the design decision, then validation where authorised",
          "caption": "Five distinct sources of knowledge inform design decisions. Authorised validation may revise earlier assumptions."
        }
      },
      {
        "id": "tuwcl-085",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-19.webp",
        "metadata": {
          "alt": "Digital forensics — concentration, evidence and interpretation",
          "caption": "Digital forensics — concentration, evidence and interpretation · Conceptual illustration"
        }
      },
      {
        "id": "tuwcl-086",
        "type": "text",
        "content": "People sometimes regard this work as a departure from the centre of the profession, as though a designer arrives in governance or security because the more desirable doors remained closed. For me, it went the other way. I walked towards the harder room on purpose, and I would do it again."
      },
      {
        "id": "tuwcl-087",
        "type": "text",
        "content": "The nature of the unfinished work here is different. Research methods must be adapted, institutional relationships negotiated and standards sometimes written before they can be followed. The designer becomes a student of the domain, an interpreter between disciplines and a custodian of uncertainty."
      },
      {
        "id": "tuwcl-088",
        "type": "text",
        "content": "The harder room is defined not only by the complexity of its technology, but by the difficulty of knowing enough about the human being to design responsibly for them. And by the obligation to do so anyway."
      },
      {
        "id": "tuwcl-089",
        "type": "heading",
        "content": "IV. Design as National Capability",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl-090",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-20.webp",
        "metadata": {
          "alt": "Conceptual map of India linked to government, people and digital services",
          "caption": "Conceptual map of India; network links are illustrative, not geographic data."
        }
      },
      {
        "id": "tuwcl-091",
        "type": "text",
        "content": "In 1947, two American psychologists, Paul Fitts and Richard Jones, published an analysis of 460 reported mistakes made while operating aircraft controls. [4] Their work examined the relationship between the pilot and the cockpit, including how control design and placement could contribute to confusion."
      },
      {
        "id": "tuwcl-092",
        "type": "text",
        "content": "Its significance lay in a reversal of the question. Instead of asking only why the human had failed to operate the machine correctly, it asked why the machine had made incorrect operation so easy. Differentiating controls by shape, for example, could help a pilot distinguish functions through touch as well as sight. This was one important contribution to the development of human factors engineering, not the single moment at which the discipline was born."
      },
      {
        "id": "tuwcl-093",
        "type": "heading",
        "content": "Bend the machine, not the human",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-094",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-21.webp",
        "metadata": {
          "alt": "Diagram: human capacity shapes the machine, producing usable performance"
        }
      },
      {
        "id": "tuwcl-095",
        "type": "text",
        "content": "Every technological system makes demands upon the human being who operates it: attention, memory, interpretation, judgement and action. These demands may be poorly represented in a technical specification, yet they determine whether the system performs as intended outside the controlled circumstances of its development."
      },
      {
        "id": "tuwcl-096",
        "type": "text",
        "content": "Training and experience can improve performance, but they cannot abolish the biological conditions under which it takes place. The machine, meanwhile, is an accumulation of decisions: the arrangement of a control panel, the sequence of information, the distinction between a warning and a notification, the visibility of an error and the possibility of recovering from one."
      },
      {
        "id": "tuwcl-097",
        "type": "text",
        "content": "When the demands of the machine exceed the reasonable capacities of the human, examine what the machine is demanding, and why. Bend the machine, not the human. This is not an argument against training, discipline or individual responsibility. It is an argument against using them indefinitely to compensate for avoidable design deficiencies."
      },
      {
        "id": "tuwcl-098",
        "type": "heading",
        "content": "When the lesson is forgotten",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-099",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-22.webp",
        "metadata": {
          "alt": "Diagram: recognise condition, meaningful information, judgement and action, human safety"
        }
      },
      {
        "id": "tuwcl-100",
        "type": "text",
        "content": "The Therac-25 radiation-therapy accidents of the 1980s exposed interacting failures in software, safety assurance, feedback and organisational response. [5] Operators were placed in circumstances where information available to them did not adequately communicate the danger to patients. The person operating the machine was a bound user. So was the person lying beneath it."
      },
      {
        "id": "tuwcl-101",
        "type": "text",
        "content": "Decades later, the Boeing 737 MAX disasters exposed another convergence of failures involving automation, engineering assumptions, certification, training and information available to pilots. [6] Neither case can be reduced to a badly designed screen. Both demonstrate the danger of expecting a person to compensate for what the rest of a complex system has failed to anticipate."
      },
      {
        "id": "tuwcl-102",
        "type": "text",
        "content": "A human cannot reliably correct a condition they cannot recognise. They cannot exercise meaningful judgement over information they have not been given. And they cannot be made responsible for every failure merely because they happen to be the last person in the chain of operation."
      },
      {
        "id": "tuwcl-103",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-23.webp",
        "metadata": {
          "alt": "Emergency coordination — competing demands and shared awareness",
          "caption": "Emergency coordination — competing demands and shared awareness · Conceptual illustration"
        }
      },
      {
        "id": "tuwcl-104",
        "type": "text",
        "content": "Human-centred design must concern itself with the whole relationship between information, authority, action and consequence."
      },
      {
        "id": "tuwcl-105",
        "type": "heading",
        "content": "From discipline to doctrine",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-106",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-24.webp",
        "metadata": {
          "alt": "Diagram: human factors, training, safety and engineering feed into acquisition and doctrine"
        }
      },
      {
        "id": "tuwcl-107",
        "type": "text",
        "content": "The United States Army institutionalised human considerations within acquisition through its Manpower and Personnel Integration programme, MANPRINT, the Army's implementation of Human Systems Integration. It brings human performance, training, personnel, safety and related concerns into system development and acquisition. [7] Britain's Human Factors Integration doctrine likewise brings people, processes and technology together within defence systems. [8]"
      },
      {
        "id": "tuwcl-108",
        "type": "text",
        "content": "The principle is straightforward: equip the soldier rather than simply find a soldier to operate the equipment. One approach begins with the machine and asks what kind of human being will be required to serve it. The other begins with the work, the person and the conditions in which that work must be performed."
      },
      {
        "id": "tuwcl-109",
        "type": "text",
        "content": "The significance is not that these institutions have solved every human-factors problem. It is that they recognise human requirements as part of the acquisition problem itself. Design has moved from being a finishing concern towards being an institutional responsibility."
      },
      {
        "id": "tuwcl-110",
        "type": "text",
        "content": "A nation may possess sophisticated technology and still struggle to translate that sophistication into dependable capability. Between what a machine can technically do and what an institution can accomplish stands an architecture of human understanding, judgement and coordination. In the age of artificial intelligence, this calls for विवेक (*viveka*), discernment: distinguishing a generated recommendation from sound judgement, and what can be automated from what ought to be. [28]"
      },
      {
        "id": "tuwcl-111",
        "type": "text",
        "content": "An intelligent system that diminishes the human capacity for independent judgement introduces a new vulnerability. Where judgement affects the liberty, safety or dignity of another human being, that vulnerability is institutional and moral as well as operational."
      },
      {
        "id": "tuwcl-112",
        "type": "text",
        "content": "The human is the specification. Not the whole of it, but the part that cannot be left until the end."
      },
      {
        "id": "tuwcl-113",
        "type": "heading",
        "content": "Capability and accountability",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-114",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-25.webp",
        "metadata": {
          "alt": "Diagram: institutional capability plus accountability plus rights and remedy"
        }
      },
      {
        "id": "tuwcl-115",
        "type": "text",
        "content": "A system that makes an institution more effective does not necessarily make it more just. A surveillance system may become easier to operate without becoming more proportionate. An investigative tool may accelerate work without making evidence more reliable. An administrative system may process applications more efficiently while making incorrect decisions harder to challenge."
      },
      {
        "id": "tuwcl-116",
        "type": "text",
        "content": "Human-centred design must ask whose capability is being increased, for what purpose, and at whose expense. Beyond the investigator stands the person being investigated. Beyond the clerk stands the citizen whose entitlement is being determined. Beyond the medical professional stands the patient. Some of these people will never encounter the interface. They may experience its most profound consequences."
      },
      {
        "id": "tuwcl-117",
        "type": "text",
        "content": "National capability must include the ability to exercise institutional power reliably and accountably, to recognise error and to protect those who would otherwise carry its cost. Human-centred requirements belong in engineering education, procurement, prototype evaluation and the continuing assessment of systems, not merely in the final review of how a product appears."
      },
      {
        "id": "tuwcl-118",
        "type": "text",
        "content": "A nation that invests in the intelligence of its machines must also invest in the understanding of the people who will use them. The question for India is not whether this work has begun. It has. The question is how deeply it has entered the rooms where our most consequential systems are conceived, commissioned and built."
      },
      {
        "id": "tuwcl-119",
        "type": "heading",
        "content": "V. The Front Door and the Far Rooms",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl-120",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-26.webp",
        "metadata": {
          "alt": "A row of doors receding in size"
        }
      },
      {
        "id": "tuwcl-121",
        "type": "text",
        "content": "India is building a new relationship between the citizen and the state. The counter is becoming a digital service. The document is becoming a record that can travel between institutions. An application that once required a journey, a queue and a day away from work can increasingly be initiated from a device held in the palm of a hand."
      },
      {
        "id": "tuwcl-122",
        "type": "text",
        "content": "In a country of India's geographical, linguistic, economic and social diversity, making a public service accessible is itself an undertaking of considerable complexity. Much foundational work has begun. The National Informatics Centre formulated Guidelines for Indian Government Websites in 2009; the current GIGW framework addresses quality and accessibility across the lifecycle of websites and applications. [9] The Digital Service Standard published by the National e-Governance Division addresses digital service design, and UX4G, an initiative under Digital India, provides reusable design components and promotes better government user experience. [10–11]"
      },
      {
        "id": "tuwcl-123",
        "type": "text",
        "content": "These initiatives are part of a developing design infrastructure for public life. But there is a distinction between designing the means through which a citizen approaches the state and designing the machinery through which the state functions. One is the front door. The other is what lies behind it."
      },
      {
        "id": "tuwcl-124",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-27.webp",
        "metadata": {
          "alt": "A front door surrounded by scaffolding"
        }
      },
      {
        "id": "tuwcl-125",
        "type": "heading",
        "content": "Beyond the front door",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-126",
        "type": "text",
        "content": "Imagine a citizen applying for a public entitlement. The language is clear, the form well organised, and the documents easily uploaded. A confirmation arrives. By conventional digital-experience measures, the transaction may appear successful."
      },
      {
        "id": "tuwcl-127",
        "type": "text",
        "content": "Somewhere behind that interface, another person must examine the application. Records may need to be reconciled; information must travel between departments; an exception may require investigation. A decision must be made by someone with the authority to make it. If something goes wrong, the citizen must be able to establish what happened and seek correction."
      },
      {
        "id": "tuwcl-128",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-28.webp",
        "metadata": {
          "alt": "Diagram: a service is more than its front door. The citizen submits a request; in the far rooms records are reviewed and reconciled, exceptions resolved, a decision authorised and communicated; the citizen receives the decision",
          "caption": "Illustrative entitlement journey, not an official government workflow."
        }
      },
      {
        "id": "tuwcl-129",
        "type": "text",
        "content": "A well-designed application cannot compensate indefinitely for a poorly designed administrative process. A clear notification cannot resolve an institutional ambiguity. A consistent visual language cannot establish accountability where responsibility has not been adequately defined. The front door may be beautifully designed while the building behind it remains difficult to inhabit."
      },
      {
        "id": "tuwcl-130",
        "type": "text",
        "content": "This is not a criticism of the work being done at the front door. It is an argument for carrying the same seriousness of design into the rest of the building."
      },
      {
        "id": "tuwcl-131",
        "type": "heading",
        "content": "The invisible users of the state",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-132",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-29.webp",
        "metadata": {
          "alt": "Diagram: records, internal users and coordination produce the citizen outcome"
        }
      },
      {
        "id": "tuwcl-133",
        "type": "text",
        "content": "Less visible than the citizen are the people through whom the citizen's experience is produced: the clerk reconciling records across incompatible systems, the district officer interpreting information from several departments, the investigator handling fragmented evidence, the public health worker maintaining records while attending to a community."
      },
      {
        "id": "tuwcl-134",
        "type": "text",
        "content": "They too are users of public technology. Many cannot choose their systems or readily change the processes within which they operate. Their difficulties do not remain inside the institution. An unnecessary administrative step becomes a delay for the citizen. An ambiguous record becomes a disputed entitlement. Fragmentation can prevent an institution from recognising a problem that no individual department can see in its entirety."
      },
      {
        "id": "tuwcl-135",
        "type": "text",
        "content": "The citizen encounters the accumulated consequences of decisions made in rooms they will never enter. Designing for the internal user of a public institution is also a form of designing for the public."
      },
      {
        "id": "tuwcl-136",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-30.webp",
        "metadata": {
          "alt": "Table: the citizen-facing surface (websites, apps and service counters); the far rooms (administration, public services, law enforcement and national security); institutional foundations (policy, procurement, standards, training and feedback)",
          "caption": "Figure 3. A conceptual architecture, not a government organisation chart."
        }
      },
      {
        "id": "tuwcl-137",
        "type": "heading",
        "content": "Sovereign capability and the Indian condition",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-138",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-31.webp",
        "metadata": {
          "alt": "Diagram: language and literacy, connectivity and shared devices inform contextual design"
        }
      },
      {
        "id": "tuwcl-139",
        "type": "text",
        "content": "India has created mechanisms through which operational requirements can meet technological innovation more directly. The Army Design Bureau facilitates engagement with industry and academia; Innovations for Defence Excellence (iDEX), launched in 2018, supports collaborative defence innovation. IIT Kanpur has established a human-centred design specialisation for defence professionals and has organised training with DRDO. [12–14] These are important beginnings, not proof that the human-centred approach has been embedded everywhere."
      },
      {
        "id": "tuwcl-140",
        "type": "text",
        "content": "There is a difference between communicating a requirement to a technology company and sustaining an understanding of the human environment from which that requirement arises. The first tells a builder what the institution wants. The second may reveal what the institution has not yet learnt to ask for. Research may discover that a problem lies elsewhere, or that solving it in one part of the institution creates a new difficulty in another."
      },
      {
        "id": "tuwcl-141",
        "type": "text",
        "content": "The environments of Indian public systems cannot simply be treated as variations of those elsewhere. A public institution may serve people across several languages, different levels of literacy, unequal connectivity and varying familiarity with technology. A service designed around uninterrupted connectivity must account for intermittent connections. A process that assumes ownership of a personal device must account for shared devices. A system built around written instructions must consider people whose understanding is primarily oral."
      },
      {
        "id": "tuwcl-142",
        "type": "text",
        "content": "These are not peripheral considerations. They are part of the specification. The same holds inside the state: equipment, training, staffing and institutional relationships influence what a system can reasonably demand of its operators. India must combine international scientific knowledge with contextual understanding that sustained engagement with its own people and institutions can produce."
      },
      {
        "id": "tuwcl-143",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-32.webp",
        "metadata": {
          "alt": "Police vehicle patrol — mobility and situational judgement",
          "caption": "Police vehicle patrol — mobility and situational judgement · Conceptual illustration"
        }
      },
      {
        "id": "tuwcl-144",
        "type": "text",
        "content": "The ambition should not be to reproduce another nation's design maturity. It should be to develop a design maturity adequate to India's own complexity."
      },
      {
        "id": "tuwcl-145",
        "type": "heading",
        "content": "From standards to institutions",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl-146",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave/fig-33.webp",
        "metadata": {
          "alt": "Diagram: standards, research capacity, procurement, enduring practice"
        }
      },
      {
        "id": "tuwcl-147",
        "type": "text",
        "content": "A design system can establish consistency and make good practices easier to reproduce. It cannot, by itself, conduct research, determine whether a requirement has been understood, or decide whether someone has meaningful authority to challenge an automated decision."
      },
      {
        "id": "tuwcl-148",
        "type": "text",
        "content": "The next step must include durable public-technology capacity: expertise in human factors; authorised research in operational environments; domain-specific standards; procurement that evaluates human and technical performance together; mechanisms for feedback and correction. Shared expertise, centres of excellence, partnerships with academic institutions and embedded multidisciplinary teams could all contribute. What matters is that the responsibility becomes permanent rather than depending on an exceptionally committed individual."
      },
      {
        "id": "tuwcl-149",
        "type": "text",
        "content": "The challenge is not merely to make the state easier to approach. It is to make it more capable of understanding and serving those who approach it. The front door is being built. It is time to enter the far rooms."
      },
      {
        "id": "tuwcl-150",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl-151",
        "type": "text",
        "content": "*Bracketed citations retain their numbering in the complete essay. Web sources checked 18 and 19 December 2026.*"
      },
      {
        "id": "tuwcl-152",
        "type": "text",
        "content": "[1] Hirschman, A. O. (1970). *Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States*. Harvard University Press. [ndlsearch.ndl.go.jp](https://ndlsearch.ndl.go.jp/en/books/R100000002-I000006216440)"
      },
      {
        "id": "tuwcl-153",
        "type": "text",
        "content": "[2] Bates and Others v Post Office Ltd (No. 6: Horizon Issues), [2019] EWHC 3408 (QB), 16 December 2019. High Court of Justice. [judiciary.uk](https://www.judiciary.uk/judgments/bates-others-v-post-office/)"
      },
      {
        "id": "tuwcl-154",
        "type": "text",
        "content": "[3] Civil Aviation Safety Authority (Australia). *Safety Behaviours: Human Factors for Pilots*, 2nd ed., booklet 9: Human Information Processing. [casa.gov.au](https://www.casa.gov.au/sites/default/files/2021-06/safety-behaviours-human-factor-for-pilots-9-human-information-processing.pdf)"
      },
      {
        "id": "tuwcl-155",
        "type": "text",
        "content": "[4] Fitts, P. M., & Jones, R. E. (1947). *Analysis of Factors Contributing to 460 “Pilot-Error” Experiences in Operating Aircraft Controls*. Army Air Forces Headquarters, Air Materiel Command, Engineering Division. [books.google.com](https://books.google.com/books/about/Analysis_of_Factors_Contributing_to_460.html?id=XjgrygAACAAJ)"
      },
      {
        "id": "tuwcl-156",
        "type": "text",
        "content": "[5] Leveson, N. G., & Turner, C. S. (1993). An Investigation of the Therac-25 Accidents. *Computer*, 26(7), 18–41. DOI: 10.1109/MC.1993.274940. [cse.msu.edu](https://cse.msu.edu/~cse470/Public/Handouts/Therac/Therac_1.html)"
      },
      {
        "id": "tuwcl-157",
        "type": "text",
        "content": "[6] U.S. House Committee on Transportation and Infrastructure (2020). *The Design, Development & Certification of the Boeing 737 MAX: Final Committee Report*. September 2020. [democrats-transportation.house.gov](https://democrats-transportation.house.gov/imo/media/doc/final_boeing_737_max_report1.pdf)"
      },
      {
        "id": "tuwcl-158",
        "type": "text",
        "content": "[7] Conant, J. M. (2014, 9 May). MANPRINT Program Integrates Human Element. U.S. Army. [army.mil](https://www.army.mil/article/125592/MANPRINT_program_integrates_human_element/)"
      },
      {
        "id": "tuwcl-159",
        "type": "text",
        "content": "[8] UK Ministry of Defence (2024). *JSP 912: Human Factors Integration for Defence Systems*, Part 2, v3.0. [assets.publishing.service.gov.uk](https://assets.publishing.service.gov.uk/media/6634dcae1834d96a0aa6d0da/JSP_912_Part_2_V3.0.pdf)"
      },
      {
        "id": "tuwcl-160",
        "type": "text",
        "content": "[9] National Informatics Centre. *Guidelines for Indian Government Websites and Apps (GIGW 3.0)*, introduction. [guidelines.india.gov.in](https://guidelines.india.gov.in/introduction/)"
      },
      {
        "id": "tuwcl-161",
        "type": "text",
        "content": "[10] National e-Governance Division (2024, 31 July). Digital Service Standard. [negd.gov.in](https://negd.gov.in/initiatives/digital-service-standard/)"
      },
      {
        "id": "tuwcl-162",
        "type": "text",
        "content": "[11] Ministry of Electronics and Information Technology. About UX4G. [ux4g.gov.in](https://www.ux4g.gov.in/get-started/about-ux4g)"
      },
      {
        "id": "tuwcl-163",
        "type": "text",
        "content": "[12] Ministry of Defence, Government of India (2022, 8 August). Indian Army Signs a MoU with Drone Federation of India (description of Army Design Bureau remit). Press Information Bureau. [pib.gov.in](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1849959&lang=2&reg=48)"
      },
      {
        "id": "tuwcl-164",
        "type": "text",
        "content": "[13] Innovations for Defence Excellence. About iDEX. [idex.gov.in](https://www.idex.gov.in/idex)"
      },
      {
        "id": "tuwcl-165",
        "type": "text",
        "content": "[14] IIT Kanpur. Human-Centred Design for Defence specialisation; and (2026, 11 September), IIT Kanpur and DRDO Conduct Training Program on Human-Machine Interaction Design for Defence Systems. [specialisation](https://www.iitk.ac.in/design/hcd-def) · [training programme](https://www.iitk.ac.in/training-program-on-hmi-design-for-defence-systems)"
      },
      {
        "id": "tuwcl-166",
        "type": "text",
        "content": "[28] Monier-Williams, M. (1899). *A Sanskrit–English Dictionary*. Digital edition hosted by the University of Hyderabad. Dictionary entries: [pramāṇa](https://sanskrit.uohyd.ac.in/SKT/MW/169.html) · [viveka](https://sanskrit.uohyd.ac.in/SKT/MW/242.html) · [yukti](https://sanskrit.uohyd.ac.in/SKT/MW/212.html) · [karuṇā](https://sanskrit.uohyd.ac.in/SKT/MW/58.html)"
      }
    ]
  },
];
