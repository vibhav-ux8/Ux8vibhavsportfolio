// Canon I essays by Vibhav Kamat, converted from the author's PDFs.
// Figures live in public/blog/<slug>/.
// Text blocks use light inline markup: *italic*, **bold** and [text](url).
import type { BlogPost } from './blog';

export const canonPosts: BlogPost[] = [
  {
    "id": "canon-008",
    "title": "Rasa: The Design of Evoked Experience",
    "excerpt": "On the Nāṭyaśāstra’s philosophy of composed feeling, and why design must aspire beyond delight.",
    "date": "December 29, 2026",
    "readTime": "17 min read",
    "tags": [
      "Indian Knowledge Systems",
      "Design Philosophy",
      "Design Education"
    ],
    "category": "DPI & Governance",
    "slug": "rasa-the-design-of-evoked-experience",
    "image": "/blog/rasa-the-design-of-evoked-experience/cover.jpg",
    "content": [
      {
        "id": "rde-001",
        "type": "heading",
        "content": "I. A First Encounter with Rasa",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-002",
        "type": "text",
        "content": "My earliest encounters with the world of performed experience go back to my school days in Ponda, Goa, where I attended summer theatre workshops conducted by Hams Theatre. As a child, I was encountering a form of making in which meaning was not confined to an object. Theatre depended on what happened between the people performing, the space, the passage of time and the people receiving the performance."
      },
      {
        "id": "rde-003",
        "type": "text",
        "content": "I now see those workshops as an important beginning to a designer’s education. The stage is a place where a gesture can matter as much as a sentence, where silence has a purpose, where light can change the meaning of what is already there. The tradition of Indian theatre asks us to take such relationships seriously."
      },
      {
        "id": "rde-004",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-01.webp",
        "metadata": {
          "alt": "Diagram: theatre (gesture and performance) leads to cultural life (ritual and relationship), then to design practice (composed encounters)",
          "caption": "The author’s remembered formative experiences and their contemporary interpretation; not a reconstruction of a specific workshop."
        }
      },
      {
        "id": "rde-005",
        "type": "text",
        "content": "My attraction to rasa has also grown through sacred places, festivals, classical music and dance. I find it everywhere in Indian cultural life, not only in formal works of art. A home, a pilgrimage, a meal shared with others, a moment of worship or a performance can carry an aesthetic and emotional richness that exceeds their obvious function."
      },
      {
        "id": "rde-006",
        "type": "text",
        "content": "In my present work, whether a digital experience, a game, an illustration or a landscape, I am interested in a more demanding question than whether the result looks good. What may arise in the person who encounters it? What can the designer knowingly contribute, and what must remain beyond the designer’s control?"
      },
      {
        "id": "rde-007",
        "type": "text",
        "content": "*An experience is not simply made; it is encountered.*"
      },
      {
        "id": "rde-008",
        "type": "heading",
        "content": "II. Beyond the Poverty of Delight",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-009",
        "type": "text",
        "content": "Design discourse has a tendency to reward the attractive, efficient and immediately satisfying. Delight can be a valuable quality, but I do not think it gives us a sufficiently rich vocabulary for the experiences worth designing. A person may be moved by beauty, troubled by injustice, strengthened by courage or quietened by a view of the natural world. None of these needs to be entertaining."
      },
      {
        "id": "rde-010",
        "type": "text",
        "content": "Don Norman’s emotional design framework provides a serious contemporary counterpoint. It distinguishes visceral, behavioural and reflective aspects of our relationships with designed things [1]. The importance of usability and meaning is not lost there. My argument is not that his account is inadequate on its own terms; it is that Bharatiya aesthetics opens a complementary inquiry into the arrangement of conditions through which a particular aesthetic experience may emerge."
      },
      {
        "id": "rde-011",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-02.webp",
        "metadata": {
          "alt": "Diagram: Don Norman (visceral, behavioural, reflective) alongside rasa theory (composition and aesthetic relish)",
          "caption": "Complementary lenses: modern emotional design addresses layers of response, while this article adapts rasa as a compositional inquiry."
        }
      },
      {
        "id": "rde-012",
        "type": "text",
        "content": "Convenience is essential in many contexts, and a public service that wastes the citizen’s time is not made better by elaborate visual treatment. But convenience alone cannot describe the human meaning of a memorial, a temple, a festival, a home or a work of art. Likewise, in a serious public service the relevant ambition may be reliability or dignity rather than surprise."
      },
      {
        "id": "rde-013",
        "type": "text",
        "content": "The problem is also cultural. When every experience is treated as a transaction, we risk neglecting the sacred, the contemplative and the relationships that give ordinary life meaning. The philosophical grounding for this concern is developed in [Article 004, Designing from Our Own Ground](/blog/designing-from-our-own-ground)."
      },
      {
        "id": "rde-014",
        "type": "text",
        "content": "*Delight is one possibility, not the measure of all experience.*"
      },
      {
        "id": "rde-015",
        "type": "heading",
        "content": "III. The Grammar of Savoured Experience",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-016",
        "type": "text",
        "content": "The word rasa evokes taste or essence. In the context of classical Indian dramaturgy it refers to a particular kind of aesthetic relishing, rather than merely an everyday mood. The Nāṭyaśāstra attributed to Bharata offers a sophisticated account of how this arises in performance. Its rasa-sūtra brings together vibhāva, anubhāva and vyabhicāri-bhāva [2–3]."
      },
      {
        "id": "rde-017",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-03.webp",
        "metadata": {
          "alt": "Diagram: vibhāva (determinants and conditions), anubhāva (manifested expression) and vyabhicāri-bhāva (transient states) lead to rasa, aesthetic relish, in relation to the sthāyi-bhāva, or enduring emotion",
          "caption": "Simplified classical concepts: the diagram represents a relationship among compositional elements, not a deterministic psychological equation."
        }
      },
      {
        "id": "rde-018",
        "type": "text",
        "content": "Vibhāva refers to determinants or circumstances; ālambana is the principal object or support, and uddīpana comprises conditions that intensify it. Anubhāva refers to the manifested or enacted expression of a state, not simply any system response. Vyabhicāri-bhāvas are transient states that enrich the enduring emotion, or sthāyi-bhāva. Later theorists differ in their accounts of how aesthetic relish arises, including the relation between actor, character and spectator [4]."
      },
      {
        "id": "rde-019",
        "type": "text",
        "content": "This is important for designers because the tradition does not confuse the stimulus, the emotion represented and the aesthetic experience received. A representation of sadness is not the same as causing everyday sadness. A performance can make sorrow aesthetically meaningful without making the spectator wish to suffer."
      },
      {
        "id": "rde-020",
        "type": "text",
        "content": "I borrow the compositional insight, not a literal psychological formula. In contemporary design, the object, surroundings, rhythm, expressions and circumstances can be studied together. The resulting experience remains contingent upon the person, their cultural comprehension, memories and situation."
      },
      {
        "id": "rde-021",
        "type": "text",
        "content": "*Rasa is more than an emotion; it is an aesthetic mode of experiencing.*"
      },
      {
        "id": "rde-022",
        "type": "heading",
        "content": "IV. The Nine Rasas: A Vocabulary of Range",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-023",
        "type": "text",
        "content": "The classical tradition describes eight rasas in Bharata’s account; śānta, or peaceful stillness, is developed and defended in later aesthetic debate, notably in Abhinavagupta’s commentary [5]. The familiar ninefold vocabulary provides an extraordinary range through which to study composed experiences."
      },
      {
        "id": "rde-024",
        "type": "text",
        "content": "Contemporary designers must resist reducing these categories to colour palettes or pictograms. No colour universally produces one rasa. Gesture, narrative, context, rhythm and interpretation operate together. Nor is a fearful event automatically bhayānaka in the aesthetic sense: an actual public service must not produce fear in the name of emotional richness."
      },
      {
        "id": "rde-025",
        "type": "text",
        "content": "The following table offers possible design questions, rather than rules for reproducing nine emotions. They are invitations to observe and compose with sensitivity, with the wider purpose of the encounter always in view."
      },
      {
        "id": "rde-026",
        "type": "text",
        "content": "*Interpretive design prompts, not a normative colour code or a claim that public services should induce these states.*\n**Śṛṅgāra, love / beauty.** Invite tenderness\n**Hāsya, comic delight.** Play with incongruity\n**Karuṇa, pathos.** Make room for care\n**Raudra, fury.** Confront indignation\n**Vīra, heroic courage.** Explore resolve\n**Bhayānaka, fear.** Explore tension in art\n**Bībhatsa, aversion.** Question repulsion\n**Adbhuta, wonder.** Invite discovery\n**Śānta, peace.** Give room for stillness"
      },
      {
        "id": "rde-027",
        "type": "text",
        "content": "*A rich vocabulary makes room for experiences that delight alone cannot describe.*"
      },
      {
        "id": "rde-028",
        "type": "heading",
        "content": "V. Sacredness and the Everyday",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-029",
        "type": "text",
        "content": "What concerns me about contemporary experience design is the tendency to secularise experience in the sense of stripping it of sacred significance, as if the only things worthy of design were the measurable, consumable or immediately useful. This is my philosophical concern, not an argument against religious neutrality in public institutions."
      },
      {
        "id": "rde-030",
        "type": "text",
        "content": "Indian cultural life often brings the sacred into ordinary existence. Festivals, family traditions, worship, pilgrimage, music, food, craft and the rhythms of seasonal change offer different ways of recognising life as more than individual consumption. Rasa is not confined to a stage or a gallery, although its classical meaning is specifically aesthetic."
      },
      {
        "id": "rde-031",
        "type": "text",
        "content": "*A proposed distinction between practical, relational and sacred dimensions of everyday life.*\n**Practical.** What supports everyday activity?\n**Relational.** What strengthens connection and care?\n**Sacred.** What invites reverence and meaning, without imposing belief?"
      },
      {
        "id": "rde-032",
        "type": "text",
        "content": "Sacredness, for the purposes of design, invites questions about reverence, attention and the scale of our own concerns. A sacred experience cannot be guaranteed by an icon, a Sanskrit word or a dramatic visual effect. It may emerge through meaning, belief, practice and relationships accumulated over a lifetime. Those meanings also differ between people and traditions."
      },
      {
        "id": "rde-033",
        "type": "text",
        "content": "A public institution must serve people of every belief and none equally. Recognising the richness of sacred life does not require imposing belief. It requires sufficient cultural intelligence to understand what matters to different people and to protect freedom of conscience."
      },
      {
        "id": "rde-034",
        "type": "text",
        "content": "*Sacredness cannot be manufactured through ornament.*"
      },
      {
        "id": "rde-035",
        "type": "heading",
        "content": "VI. Darśana: Experience Beyond the Screen",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-036",
        "type": "text",
        "content": "Diana Eck’s study of darśana explores seeing the divine image in the Hindu tradition, including the interrelationships of image, temple and pilgrimage [6]. I find this a powerful way to think about a composed encounter, provided that the devotional act itself is not reduced to a design technique."
      },
      {
        "id": "rde-037",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-04.webp",
        "metadata": {
          "alt": "A temple threshold in laterite and dark stone, with oil lamps, opening on to a lit inner shrine",
          "caption": "Conceptual temple threshold illustration; AI-generated, not a depiction of a particular shrine."
        }
      },
      {
        "id": "rde-038",
        "type": "text",
        "content": "Consider a temple visit. An approach, a threshold, changing scale, sound, light, a ritual and the presence of others can frame the encounter with a sacred image. These are not universally identical across temples. The diagrammatic reading of approach and revelation is my interpretation of an experiential possibility, rather than a claim that all temple architecture follows the same sequence."
      },
      {
        "id": "rde-039",
        "type": "text",
        "content": "Contemporary digital design can learn from the relationship between pacing, anticipation and revelation. It can also learn from the restraint of a space that does not demand immediate engagement. Every interaction need not compete for attention, and every transition need not become a spectacle."
      },
      {
        "id": "rde-040",
        "type": "text",
        "content": "What cannot be transferred mechanically is the meaning of darśana to a devotee. The visual experience is embedded in faith, practice, memory and community. The designer must be able to distinguish what can be composed from what deserves to remain unappropriated."
      },
      {
        "id": "rde-041",
        "type": "text",
        "content": "*A threshold can change the quality of attention.*"
      },
      {
        "id": "rde-042",
        "type": "heading",
        "content": "VII. Wonder Beyond Expectation",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-043",
        "type": "text",
        "content": "I find an experience especially profound when it takes me beyond my expectations. At its best, wonder can arise through a surprising relationship, a previously unseen detail, a vastness that exceeds our ordinary scale of attention or a new understanding of what was already familiar."
      },
      {
        "id": "rde-044",
        "type": "text",
        "content": "In Dharmic Futures, my creative interest includes the relationship between mystery, future, refinement and celestial imagination. In Srujanalaya, I am working with refined visual backgrounds, subtle movements and the way a digital encounter unfolds. Such intentions cannot be taken as proof that visitors will experience adbhuta; that needs to be explored through their own responses."
      },
      {
        "id": "rde-045",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-05.webp",
        "metadata": {
          "alt": "Diagram: anticipation (invite attention), encounter (reveal a relationship), afterglow (allow reflection)",
          "caption": "Proposed experiential sequence; no claim that wonder follows a fixed timeline or can be guaranteed."
        }
      },
      {
        "id": "rde-046",
        "type": "text",
        "content": "My sacred-site illustrations likewise bring composition, proportion, atmosphere and revelation together. What matters is not simply visual complexity, but what a relationship between elements might allow someone to notice or contemplate. Kashi, Parv Darshini and other cultural projects create opportunities to explore rasa through play, narrative and time. The learning dimension of play is examined further in Article 023, Play as a Teacher."
      },
      {
        "id": "rde-047",
        "type": "text",
        "content": "I distinguish wonder from shock. A sudden distraction can capture attention without giving the experience any enduring meaning. The designer can compose the conditions for discovery and leave room for the imagination, while resisting the temptation to demand admiration."
      },
      {
        "id": "rde-048",
        "type": "text",
        "content": "*Wonder is an invitation to see beyond what was expected.*"
      },
      {
        "id": "rde-049",
        "type": "heading",
        "content": "VIII. Kuteeram and the Experience of Place",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-050",
        "type": "text",
        "content": "Kuteeram has given me a different medium in which to explore experience. At the scale of a home and its surroundings, design decisions embrace natural materials, trees, water, views, light, conversation and the passage of the day. The environment is not a screen that ends when a task is complete. It participates in everyday life."
      },
      {
        "id": "rde-051",
        "type": "text",
        "content": "The laterite cottage, shaded areas, a study, the veranda, the outdoor seating beneath trees and the places for shared meals are part of the project vocabulary. I see them as opportunities to understand how ordinary routines, friendship and the changing natural world can shape an encounter with place. This is an account of design intentions and possibilities, not a claim that a completed environment has been evaluated."
      },
      {
        "id": "rde-052",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-06.webp",
        "metadata": {
          "alt": "Diagram: cottage (shelter and ordinary work), veranda (shade and conversation) and landscape (trees, water and seasons) lead to everyday life as the encounter, where lived patterns change across hours, people and seasons",
          "caption": "Conceptual diagram drawn from Kuteeram’s design vocabulary; not a survey or construction plan."
        }
      },
      {
        "id": "rde-053",
        "type": "text",
        "content": "Architecture makes the limitations of designing experience especially clear. Weather, seasons, plants, the habits of people and their relationships continue to alter the atmosphere long after a designer has made a decision. A home that invites contemplation must also serve the ordinary practical demands of living."
      },
      {
        "id": "rde-054",
        "type": "text",
        "content": "Rasa is thus a possible lens for examining place through light, material, scale, movement and relationships. The same concern extends into my thinking about creation in Article 021, The Home of Creation."
      },
      {
        "id": "rde-055",
        "type": "text",
        "content": "*A place is experienced through life, not merely through its appearance.*"
      },
      {
        "id": "rde-056",
        "type": "heading",
        "content": "IX. The Grave Rasas and Public Responsibility",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-057",
        "type": "text",
        "content": "Maya Lin’s Vietnam Veterans Memorial offers a compelling cross-cultural example of a composed encounter with grief and remembrance. Its polished dark granite walls, embedded in the landscape and bearing names, reflect the visitors alongside the inscriptions [7]. The work allows a relationship between person, place and memory without prescribing a single response."
      },
      {
        "id": "rde-058",
        "type": "text",
        "content": "I understand this through the lens of karuṇa, while recognising that the memorial belongs to its own historical and cultural context and was not designed according to Indian rasa theory. Its power also illustrates why not every valuable experience can be assessed through positive satisfaction or delight."
      },
      {
        "id": "rde-059",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-07.webp",
        "metadata": {
          "alt": "Diagram: person arrives (an existing concern), service encounter (clear, respectful action), person leaves (informed and able to act)",
          "caption": "The desired public-service experience is grounded in what the institution actually delivers."
        }
      },
      {
        "id": "rde-060",
        "type": "text",
        "content": "A public service has a different intention from a memorial or a performance. A person seeking healthcare, filing a report or obtaining a necessary document is not primarily an audience for art. They deserve clear information, reliability, agency, respectful treatment and a path through difficulty. It is ethically inappropriate to treat their anxiety as a creative material for dramatic effect."
      },
      {
        "id": "rde-061",
        "type": "text",
        "content": "The designer’s role in a consequential system is to convey dependable competence through both the interface and the institution behind it. The responsibilities of such designers are considered in [Article 006, The Operator’s Console](/blog/the-operators-console) and [Article 005, The Underserved Citizen](/blog/the-underserved-citizen)."
      },
      {
        "id": "rde-062",
        "type": "text",
        "content": "*Reliability is not a visual style. It is an earned experiential quality.*"
      },
      {
        "id": "rde-063",
        "type": "heading",
        "content": "X. Case Study: Passport Seva Kendras",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-064",
        "type": "text",
        "content": "India’s Passport Seva Project illustrates how public-service experiences can change through the coordination of administrative processes, digital systems, physical environments and personnel. The Ministry of External Affairs reported that all 77 planned Passport Seva Kendras were operational by June 2012, working with Tata Consultancy Services [8]."
      },
      {
        "id": "rde-065",
        "type": "text",
        "content": "A contemporary Business Standard report describes an applicant’s contrast between an earlier prolonged queue and the more streamlined renewal experience at a Mumbai Kendra, while also noting remaining problems [9]. These accounts are evidence of reported changes in service organisation; they are not a comprehensive measurement of feelings or proof that all applicants shared the experience."
      },
      {
        "id": "rde-066",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-08.webp",
        "metadata": {
          "alt": "Diagram: before visit (clear requirements and access), at the centre (order, assistance and dignity), after the visit (credible status and recourse)",
          "caption": "Interpretive service journey; not the exact operational workflow of a Passport Seva Kendra."
        }
      },
      {
        "id": "rde-067",
        "type": "text",
        "content": "The useful lesson is that the emotional quality of a public service emerges from the entire encounter: finding the service, understanding requirements, reaching the premises, knowing where to go, receiving assistance and seeing an appropriate next step. Digital convenience cannot compensate for uncertainty or indignity elsewhere in the process."
      },
      {
        "id": "rde-068",
        "type": "text",
        "content": "For me, the ambition here is not to impose a rasa vocabulary on an institution. It is to recognise that respect, confidence and a sense of being taken seriously can emerge from consistent service delivery. At national scale, as argued in [Article 007, At the Scale of a Billion](/blog/at-the-scale-of-a-billion), quality depends on the maturity of institutions as much as the digital infrastructure."
      },
      {
        "id": "rde-069",
        "type": "text",
        "content": "*A dignified service must be organised to deliver dignity.*"
      },
      {
        "id": "rde-070",
        "type": "heading",
        "content": "XI. A Method of Evocation, Not Control",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-071",
        "type": "text",
        "content": "I propose a contemporary design approach informed by rasa: begin with the situation of a person, not with a desired emotional outcome detached from their reality. Ask what the context calls for, which parts of the experience can be deliberately composed, and what should remain open to personal interpretation."
      },
      {
        "id": "rde-072",
        "type": "text",
        "content": "*A proposed design method inspired by rasa; feedback informs subsequent composition, not the manipulation of people.*\n**Understand.** Person, setting, purpose and existing state\n**Compose.** Form, rhythm, material, language and service\n**Encounter.** Leave room for personal interpretation\n**Evaluate & revise.** Listen to unexpected responses and observe consequences"
      },
      {
        "id": "rde-073",
        "type": "text",
        "content": "Identify the ingredients available to the designer: objects, visual hierarchy, spatial organisation, rhythm, movement, material, sound, silence, language, narrative and human interaction. In a public service, add staffing, accessibility, clarity, evidence, recovery and the real ability to fulfil a promise. Then compose and test the encounter."
      },
      {
        "id": "rde-074",
        "type": "text",
        "content": "Evaluation should invite the person’s own account rather than simply ask whether the designer succeeded in producing a named rasa. Observe actions, listen to descriptions, identify unexpected interpretations, distinguish preference from actual outcomes and pay attention to those who experience the design differently. Ask what ought to be changed, not how to compel the desired answer."
      },
      {
        "id": "rde-075",
        "type": "text",
        "content": "This is a proposed method, not an experimentally validated adaptation of the Nāṭyaśāstra. Its central conviction is that the designer can make certain conditions more or less favourable, but the experience belongs to the experiencer."
      },
      {
        "id": "rde-076",
        "type": "text",
        "content": "*Prepare the conditions. Do not claim ownership of the feeling.*"
      },
      {
        "id": "rde-077",
        "type": "heading",
        "content": "XII. The Ethics and Limits of Design",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-078",
        "type": "text",
        "content": "As designers we are tempted to believe that a sufficiently clever system will resolve the complexity of human life. We must recognise the limits of our systems and ideas. Nothing we make is an ultimate answer. The universe does not arrange itself around the intentions of the designer."
      },
      {
        "id": "rde-079",
        "type": "text",
        "content": "That conviction shapes my approach to the ethics of experience design. Never manufacture false trust. Do not conceal information, exploit fear, manipulate vulnerable people or compromise freedom of judgement. An attractive interface must never lend unwarranted authority to an unreliable institution, and a persuasive experience must not become a mechanism for coercion."
      },
      {
        "id": "rde-080",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-09.webp",
        "metadata": {
          "alt": "Diagram: within our influence (choices, truthful expression, access and consequences) alongside beyond our control (personal interpretation, nature, time and uncertainty)",
          "caption": "The designer’s responsibility concerns choices and consequences, while the person’s experience remains their own."
        }
      },
      {
        "id": "rde-081",
        "type": "text",
        "content": "Respect for cultural sensitivity is equally important. The fact that an image, gesture or ritual has meaning for one person does not entitle us to assume it has the same meaning for everyone. In commercial contexts, a designed experience should not sacrifice people’s wellbeing for compulsive engagement."
      },
      {
        "id": "rde-082",
        "type": "text",
        "content": "The ambition of design may be considerable, but it must proceed with humility. We work within systems of people, institutions, nature, time and uncertainty that exceed our control. A person is not an input into our aesthetic equation. They have the freedom to experience what we make differently from the way we intended."
      },
      {
        "id": "rde-083",
        "type": "text",
        "content": "*Recognise the limits of what design can know, promise and control.*"
      },
      {
        "id": "rde-084",
        "type": "heading",
        "content": "XIII. Teaching Rasa as a Design Practice",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-085",
        "type": "text",
        "content": "Rasa belongs in a contemporary design education only if the student engages with it as more than heritage terminology. Theatre, music, dance, literature, art, architecture and observed cultural life can be studied as distinct practices of composition, each with its own domain knowledge and history."
      },
      {
        "id": "rde-086",
        "type": "text",
        "content": "The student needs to experience how narrative, gesture, timing, space and material change the quality of attention. They should also understand how to listen to the responses of different participants without treating one interpretation as definitive. A study of aesthetics must make room for both cultural literacy and intellectual rigour."
      },
      {
        "id": "rde-087",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-10.webp",
        "metadata": {
          "alt": "Diagram: encounter (study a lived experience), compose (create a considered alternative), reflect (observe, critique and revise)",
          "caption": "A proposed studio learning cycle, not a claim about the current curriculum."
        }
      },
      {
        "id": "rde-088",
        "type": "text",
        "content": "The Svadharma Design Programme could make such inquiry an interdisciplinary studio. A student might compare a performance, a public space and a digital experience, identify their compositional structures, and deliberately create an alternative. They should explain what they intended, observe the responses, identify unanticipated effects and revise."
      },
      {
        "id": "rde-089",
        "type": "text",
        "content": "Practitioners who can bring the realities of their craft into the school are central to this ambition, an argument elaborated in [Article 003, The First Teachers](/blog/the-first-teachers). The aim is not a graduate who knows nine Sanskrit names, but a designer capable of careful composition, cultural understanding, ethical judgement and openness to the experiences of others."
      },
      {
        "id": "rde-090",
        "type": "text",
        "content": "*Teach aesthetic judgement through making, witnessing and reflection.*"
      },
      {
        "id": "rde-091",
        "type": "heading",
        "content": "XIV. Studio Brief: A Patient Who Is Expected",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-092",
        "type": "text",
        "content": "Proposed six-week studio, inspired by Goa Medical College’s outpatient appointment system. The Government of Goa announced an initial online-booking trial starting 4 February 2026 across five departments [10]. Subsequent reporting recorded both phased expansion and difficulties involving queues and registration [11–12]. These are time-specific observations, not a current assessment of the hospital."
      },
      {
        "id": "rde-093",
        "type": "text",
        "content": "Consider a fictional older patient from Ponda arriving with a booking, unsure whether further registration is required. The aim is to design an end-to-end experience in which requirements, timing, direction, accessible assistance and communication are understandable. Clinical urgency and staff workflows must be respected; no prototype should promise a clinical outcome or an exact waiting time without evidence."
      },
      {
        "id": "rde-094",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-11.webp",
        "metadata": {
          "alt": "Diagram: weeks 1–2, study journey and feeling; weeks 3–4, compose a service concept; weeks 5–6, evaluate and revise",
          "caption": "Fictional teaching scenario; no medical or operational intervention is proposed without institutional approval."
        }
      },
      {
        "id": "rde-095",
        "type": "text",
        "content": "**Weeks 1–2:** With appropriate permissions, observe service journeys and interview patients and staff who consent. Map the practical journey and self-reported feelings; use no identifiable medical records. **Weeks 3–4:** Design and compare accessible booking confirmations, arrival signage, waiting communication and help pathways."
      },
      {
        "id": "rde-096",
        "type": "text",
        "content": "**Weeks 5–6:** Test synthetic scenarios with willing participants, including people with limited digital experience. Assess clarity, accuracy of expectations, staff burden, accessibility, perceived respect and the ability to act. Present a service blueprint, prototype and evaluation report alongside unresolved operational questions."
      },
      {
        "id": "rde-097",
        "type": "text",
        "content": "*A patient deserves a service that earns confidence, not a message that merely claims it.*"
      },
      {
        "id": "rde-098",
        "type": "heading",
        "content": "XV. The Savoured State",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-099",
        "type": "text",
        "content": "The first lesson I take from rasa is that the vocabulary of experience is much richer than delight. The second is that the elements of composition deserve deliberate attention. The third, perhaps the most important, is that an experience cannot be wholly possessed by its maker."
      },
      {
        "id": "rde-100",
        "type": "text",
        "content": "My childhood encounters with theatre in Ponda, my attraction to the sacred and my work across digital experiences, cultural projects, illustrations, games and physical environments are different paths into the same question. What can we make that gives a person the possibility of encountering something more meaningful than they initially expected?"
      },
      {
        "id": "rde-101",
        "type": "image",
        "content": "/blog/rasa-the-design-of-evoked-experience/fig-12.webp",
        "metadata": {
          "alt": "Diagram: compose (attention, form and meaning), care (truth, context and responsibility), release (freedom and openness)",
          "caption": "A synthesis of the essay’s proposed commitments: composition, openness and responsibility."
        }
      },
      {
        "id": "rde-102",
        "type": "text",
        "content": "In some contexts this may be adbhuta or śānta in the aesthetic sense. In others it may be a reliable public service, clarity, confidence or a relationship strengthened through the everyday. The design objective must be appropriate to the situation, without confusing ordinary functional or ethical outcomes with classical aesthetic relish."
      },
      {
        "id": "rde-103",
        "type": "text",
        "content": "There is great creative possibility in studying the Bharatiya tradition seriously, rather than copying its outward forms. There is equal importance in recognising our smallness before the complexity of the world. Compose with care. Leave room for what cannot be predicted. Let the experience belong to the person."
      },
      {
        "id": "rde-104",
        "type": "text",
        "content": "*The designer prepares the conditions; the experience belongs to the person.*"
      },
      {
        "id": "rde-105",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "rde-106",
        "type": "text",
        "content": "[1] Norman, D. A. *Emotional Design: People and Things*. Author’s account of visceral, behavioural and reflective levels. [jnd.org](https://jnd.org/emotional-design-people-and-things/)"
      },
      {
        "id": "rde-107",
        "type": "text",
        "content": "[2] INFLIBNET e-PG Pathshala. The Rasa Theory of Bharata, Indian Aesthetics and Fine Arts. [ebooks.inflibnet.ac.in](https://ebooks.inflibnet.ac.in/icp04/chapter/the-rasa-theory-of-bharata/)"
      },
      {
        "id": "rde-108",
        "type": "text",
        "content": "[3] INFLIBNET e-PG Pathshala. Nāṭyaśāstra, Vedic, Epic and Puranic Culture of India. [ebooks.inflibnet.ac.in](https://ebooks.inflibnet.ac.in/icp05/chapter/na%E1%B9%ADyasastra/)"
      },
      {
        "id": "rde-109",
        "type": "text",
        "content": "[4] INFLIBNET e-PG Pathshala. Rasa, Indian Literary Criticism and Theory (schools of interpretation). [ebooks.inflibnet.ac.in](https://ebooks.inflibnet.ac.in/engp11/chapter/rasa/)"
      },
      {
        "id": "rde-110",
        "type": "text",
        "content": "[5] INFLIBNET e-PG Pathshala. Abhinavagupta: Abhinavabharati (śānta and aesthetic interpretation). [ebooks.inflibnet.ac.in](https://ebooks.inflibnet.ac.in/engp11/chapter/abhinavagupta-abhinavabharati/)"
      },
      {
        "id": "rde-111",
        "type": "text",
        "content": "[6] Eck, D. L. (1998). *Darsan: Seeing the Divine Image in India*, 3rd ed. Columbia University Press. [cup.columbia.edu](https://cup.columbia.edu/book/darsan/9780231112659/)"
      },
      {
        "id": "rde-112",
        "type": "text",
        "content": "[7] U.S. National Park Service. Vietnam Veterans Memorial (design and interpretive overview). [home.nps.gov](https://home.nps.gov/places/000/vietnam-veterans-memorial.htm)"
      },
      {
        "id": "rde-113",
        "type": "text",
        "content": "[8] Ministry of External Affairs. India Foreign Relations 2012, section on Passport Seva Kendras. [mea.gov.in](https://www.mea.gov.in/images/pdf/india-foreign-relation-2012.pdf#page=206)"
      },
      {
        "id": "rde-114",
        "type": "text",
        "content": "[9] Shinde, S. Passport centres show the way. *Business Standard*, updated 20 January 2013. [business-standard.com](https://www.business-standard.com/amp/article/beyond-business/passport-centres-show-the-way-112093000040_1.html)"
      },
      {
        "id": "rde-115",
        "type": "text",
        "content": "[10] Government of Goa, Department of Information and Publicity (30 January 2026). Online booking of slots for GMC OPD services from Feb 4. [dip.goa.gov.in](https://dip.goa.gov.in/online-booking-of-slots-for-gmc-opd-services-from-feb-4/)"
      },
      {
        "id": "rde-116",
        "type": "text",
        "content": "[11] The Goan (9 May 2026). GMC adds 7 more depts for online OPD appointments. [thegoan.net](https://www.thegoan.net/goa-news/%EF%BB%BFgmc-adds-7-more-depts-for-online-opd-appointments/147887.html)"
      },
      {
        "id": "rde-117",
        "type": "text",
        "content": "[12] Times of India (2026). Queues continue at GMC as online slots find few takers. [timesofindia.indiatimes.com](https://timesofindia.indiatimes.com/city/goa/queues-continue-at-gmc-as-online-slots-find-few-takers/articleshow/130341351.cms)"
      },
      {
        "id": "rde-118",
        "type": "heading",
        "content": "Research and authorship note",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "rde-119",
        "type": "text",
        "content": "Personal accounts and project interests are drawn from the author’s interview responses. No outcomes are attributed to projects without evidence. The classical concepts are scholarly summaries, and the proposed methods, design interpretations and studio are contemporary authorial proposals, not established clinical or psychological models. The cover and the temple threshold are conceptual illustrations, AI-generated; the cover is not a photograph of the author’s childhood workshop. Sources checked 29 December 2026. Articles 021 and 023, mentioned in the text, are not yet published on this site."
      }
    ]
  },
  {
    "id": "canon-007",
    "title": "At the Scale of a Billion",
    "excerpt": "On designing digital public infrastructure for everyone at once, and holding the billion and the one in mind together.",
    "date": "December 27, 2026",
    "readTime": "16 min read",
    "tags": [
      "Public Systems",
      "Design Philosophy",
      "Design Education"
    ],
    "category": "DPI & Governance",
    "slug": "at-the-scale-of-a-billion",
    "image": "/blog/at-the-scale-of-a-billion/cover.jpg",
    "content": [
      {
        "id": "asb-001",
        "type": "heading",
        "content": "I. One Decision, a Billion Times",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-002",
        "type": "text",
        "content": "I have been working in a part of rural Karnataka where even reliable 4G connectivity cannot be taken for granted. Yet the small merchant accepts a digital payment, and WhatsApp has become part of the working language of commerce. Cash and digital transactions coexist. People learn through their relationships, sometimes without formal training. What impresses me is not merely the technology, but the ease with which many people have made it their own."
      },
      {
        "id": "asb-003",
        "type": "text",
        "content": "India’s achievement is considerable. UIDAI reported 142.76 crore Aadhaar numbers generated by 16 September 2025 [1]. NPCI’s monthly series recorded 24.715 billion UPI transactions in November 2026 [2]. Neither statistic counts distinct active users or establishes universal access; each tells us something different about the scale of the underlying systems."
      },
      {
        "id": "asb-004",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-01.webp",
        "metadata": {
          "alt": "142.76 crore Aadhaar numbers generated, cumulative as at 16 September 2025 [1]; 24.715 billion UPI transactions, November 2026 total [2]",
          "caption": "Two different measures of scale; neither indicates the number of people able to use a service independently."
        }
      },
      {
        "id": "asb-005",
        "type": "text",
        "content": "In a design file, a default can be a required field, a preferred language, an error message or an assumption about the device a citizen possesses. When that default becomes part of shared public infrastructure, its effects can be repeated across many different contexts. Design at this scale is not simply the craft of making a product. It is the craft of shaping part of our public world."
      },
      {
        "id": "asb-006",
        "type": "text",
        "content": "I regard primary research as fundamental to adoption. A familiar action, a trustworthy intermediary or an appropriate communication model can make an innovation accessible. My observations are personal rather than a formal study of UPI or WhatsApp: they prompt the question I want designers to ask. What allowed people to integrate this technology into their own lives?"
      },
      {
        "id": "asb-007",
        "type": "text",
        "content": "*At population scale, a design decision becomes a condition of public life.*"
      },
      {
        "id": "asb-008",
        "type": "heading",
        "content": "II. The Arithmetic of the Margin",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-009",
        "type": "text",
        "content": "Before dismissing an exception, multiply it. In a hypothetical service attempted once by one billion people, a failure rate of one per cent means ten million failed attempts. Even a tenth of one per cent means one million. If the same avoidable delay of ten seconds is incurred a billion times, the total is about 317 person-years. This is illustrative arithmetic, not a measured failure rate for any Indian platform."
      },
      {
        "id": "asb-010",
        "type": "text",
        "content": "That calculation is the beginning of judgement, not its end. A missed minor convenience is not equivalent to a denied essential service. Repeated attempts may burden the same household; a geographic concentration of failure may be hidden by the national average. A designer must know severity, distribution, duration and whether recovery is possible."
      },
      {
        "id": "asb-011",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-02.webp",
        "metadata": {
          "alt": "Bar chart of failed attempts among one billion: a 1.0% failure rate gives 10 million, 0.1% gives 1 million, 0.01% gives 100,000",
          "caption": "Illustrative calculation assuming one billion independent attempts; actual rates and unique affected citizens require measurement."
        }
      },
      {
        "id": "asb-012",
        "type": "text",
        "content": "James C. Scott warned that administrative systems make society legible by simplifying it, often missing situated practical knowledge [3]. We need coherent records to administer services, but the categories must not become more important than the lives they describe. The person who cannot fit the form must remain visible to the institution."
      },
      {
        "id": "asb-013",
        "type": "text",
        "content": "The argument about the individual beyond the interface is developed in [Article 005, The Underserved Citizen](/blog/the-underserved-citizen). Here the addition is the discipline of scale: report both the average and the failures that matter most, then examine those failures on the ground."
      },
      {
        "id": "asb-014",
        "type": "text",
        "content": "*Before calling a problem rare, find out whom it affects and what it costs them.*"
      },
      {
        "id": "asb-015",
        "type": "heading",
        "content": "III. CoWIN: A Remarkable Achievement and a Warning",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-016",
        "type": "text",
        "content": "India’s vaccination programme shows why the same infrastructure can support a national response and still create barriers. In May 2021, online appointment processes for adults aged 18–44 made access particularly difficult for some people without the means to register digitally. An effective booking interface did not guarantee equal access to vaccination."
      },
      {
        "id": "asb-017",
        "type": "text",
        "content": "On 24 May 2021, the Ministry of Health announced on-site and facilitated group registration for this age group at government vaccination centres, subject to state and local decisions [4]. On 31 May, the Supreme Court expressed concern about the digital divide and the risks of relying on online registration; it discussed connectivity, literacy and accessibility among the obstacles [5]. The policy adaptation therefore preceded the order. The court’s scrutiny illustrates the importance of independent accountability, not a simple cause-and-effect story."
      },
      {
        "id": "asb-018",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-03.webp",
        "metadata": {
          "alt": "Timeline: 1 May 2021, eligibility expanded; 24 May 2021, on-site option announced; 31 May 2021, court examines access",
          "caption": "Documented chronology [4–5]; the availability of assisted registration depended on implementation."
        }
      },
      {
        "id": "asb-019",
        "type": "text",
        "content": "The lesson is not that the digital platform should never have existed. It is that an alternative channel must be designed as part of the service, including staffing, capacity, clear eligibility and a means of learning whether people are still being missed."
      },
      {
        "id": "asb-020",
        "type": "text",
        "content": "Imagine a citizen arriving at a centre after travelling a long distance, without her own smartphone. That is a design scenario, not a person I claim to have interviewed. Test the full journey with such circumstances in mind, not only the successful transaction. As I argue in Article 015, Being Found, discovery and arrival are part of delivery itself."
      },
      {
        "id": "asb-021",
        "type": "text",
        "content": "*A digital success can coexist with an access failure.*"
      },
      {
        "id": "asb-022",
        "type": "heading",
        "content": "IV. Plurality Is the Brief",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-023",
        "type": "text",
        "content": "The scale of India is inseparable from the diversity of India: geography, language, competence, aspiration, economic circumstance, household organisation and ways of life. A well-connected office in a metropolis and a small business in a region with patchy connectivity are not equivalent design environments."
      },
      {
        "id": "asb-024",
        "type": "text",
        "content": "The Eighth Schedule of the Constitution lists 22 languages [6]; it is not an exhaustive account of the languages and varieties spoken in India. BHASHINI aims to expand multilingual access through speech and translation technologies [7]. That is an important ambition, but a mission statement is not evidence of equally effective recognition or translation in all contexts."
      },
      {
        "id": "asb-025",
        "type": "text",
        "content": "*A proposed separation of shared requirements and locally adaptable service design.*\n**Shared nationally.** Interoperability, privacy safeguards, accessibility\n**Adapted regionally.** Speech, text, language, service workflows\n**Responsive locally.** Assistance, offline paths, community feedback"
      },
      {
        "id": "asb-026",
        "type": "text",
        "content": "Design in multiple languages from the first sketch. Test speech, text, accessible interfaces, assisted interaction and low-bandwidth conditions. Voice can overcome some reading barriers; it can also fail in noisy places, expose confidential information or misrecognise dialects. A citizen should retain meaningful choices rather than be compelled to use a supposedly inclusive modality."
      },
      {
        "id": "asb-027",
        "type": "text",
        "content": "National standards and regional diversity are an endless negotiation. Standardise the rails for interoperability, privacy and accessibility. Leave room for regional language, local communication, cultural practice and alternative service delivery. Invite local designers and communities to participate continuously in that negotiation, not merely translate a finished decision."
      },
      {
        "id": "asb-028",
        "type": "text",
        "content": "*Language is not a finishing touch. It is part of access.*"
      },
      {
        "id": "asb-029",
        "type": "heading",
        "content": "V. Designing the Rails, Not Only the Train",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-030",
        "type": "text",
        "content": "Shared digital public infrastructure is a different design object from an application. Identity, payments and data exchange can provide reusable capabilities upon which many independent services are built. India Stack exemplifies this architectural ambition [8]. A designer working at this layer shapes not just one interface but the assumptions that downstream teams inherit."
      },
      {
        "id": "asb-031",
        "type": "text",
        "content": "Estonia’s X-Road is instructive because it provides a common approach to exchanging data among information systems rather than requiring every service to maintain a separate connection [9]. Its architecture is distributed, with common governance and interoperability mechanisms. It is not a claim that India’s institutions or circumstances can be copied from Estonia."
      },
      {
        "id": "asb-032",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-04.webp",
        "metadata": {
          "alt": "Diagram: identity (verified information), payments (transfer capability) and data exchange (governed access) all lead to downstream services and citizen experiences, where shared assumptions must be examined before propagation",
          "caption": "Conceptual DPI architecture, not a technical specification or a map of any one existing platform."
        }
      },
      {
        "id": "asb-033",
        "type": "text",
        "content": "A protocol is not exempt from design questions. What may a downstream application request? How does an unsuccessful transaction become understandable? What options exist when someone cannot follow the default route? Which records need to be retained, corrected or contested? Where do legitimate constraints require specialist review?"
      },
      {
        "id": "asb-034",
        "type": "text",
        "content": "The designer must collaborate with engineers, domain experts, policy specialists and frontline workers before the constraints have become irreversible. The same system thinking extends from physical infrastructure to digital systems. The ability to move across disciplines is explored in Article 024, The Transdisciplinary Designer."
      },
      {
        "id": "asb-035",
        "type": "text",
        "content": "*Platforms set other people’s defaults.*"
      },
      {
        "id": "asb-036",
        "type": "heading",
        "content": "VI. Digital Sovereignty Without Isolation",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-037",
        "type": "text",
        "content": "My experience in the field makes me appreciate the adoption of UPI, but it also makes me ask why so much everyday communication depends on platforms over which India has limited control. In domains such as law enforcement, defence and governance, the question of technological autonomy is particularly consequential."
      },
      {
        "id": "asb-038",
        "type": "text",
        "content": "By digital sovereignty I mean the ability to govern critical dependencies: technology, data, infrastructure, continuity of operations and the capability to adapt systems in the public interest. This is not a demand to reject everything developed elsewhere; self-reliance should include open standards, interoperability, collaboration and the knowledge to make independent choices."
      },
      {
        "id": "asb-039",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-05.webp",
        "metadata": {
          "alt": "Diagram: technology autonomy (critical dependencies and continuity) alongside rights and safeguards (privacy, oversight and recourse)",
          "caption": "Sovereignty and civil liberty are complementary design obligations, not opposite ends of a single scale."
        }
      },
      {
        "id": "asb-040",
        "type": "text",
        "content": "Nor should sovereignty imply concentrating unlimited power in the state. Privacy safeguards, clear limits on access, accountable governance, independent review, accessible grievance mechanisms and meaningful consent where appropriate are equally important. The UN’s Universal DPI Safeguards Framework offers a public-interest reference point for lifecycle safeguards [10]."
      },
      {
        "id": "asb-041",
        "type": "text",
        "content": "Public institutions have different legitimate mandates, and some systems require heightened confidentiality. Yet those obligations do not remove the designer’s moral responsibility. As I discuss in [Article 006, The Operator’s Console](/blog/the-operators-console), the powers of intelligence and technology must be accompanied by conscience. The greater the capacity, the more seriously we must consider who can exercise it, against whom and with what accountability."
      },
      {
        "id": "asb-042",
        "type": "text",
        "content": "*A sovereign system must protect the sovereignty of the person as well.*"
      },
      {
        "id": "asb-043",
        "type": "heading",
        "content": "VII. Digitisation Is Not Institutional Maturity",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-044",
        "type": "text",
        "content": "In my encounters with government services in Goa, I have found the underlying administrative system relatively accessible, sometimes even before digitisation. This is my experience, not a measured interstate ranking. Smaller-scale governance can be different from the challenge of serving large, heterogeneous states, where implementation and capacity vary considerably."
      },
      {
        "id": "asb-045",
        "type": "text",
        "content": "A portal cannot compensate for unpredictable office behaviour, unclear ownership, insufficient training or a lack of professional responsibility. It can even make these weaknesses harder to see. If the file has moved digitally but no one is responsible for acting on it, the citizen has gained little."
      },
      {
        "id": "asb-046",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-06.webp",
        "metadata": {
          "alt": "Diagram: institutional capability (people, discipline and ownership), digital capability (accessible, reliable infrastructure), public outcome (predictable service and trust)",
          "caption": "Conceptual comparison: capable technology and mature institutions must develop together."
        }
      },
      {
        "id": "asb-047",
        "type": "text",
        "content": "That is why the institutional and the technological designs must be developed together. Invest in staff competence, service standards, clear responsibilities, predictable processes, respectful communication, independent evaluation and the capacity to correct failures. Where appropriate, invite private industry to contribute research, intent, capabilities and management, not just software procurement."
      },
      {
        "id": "asb-048",
        "type": "text",
        "content": "Public accountability must remain with public institutions. Private expertise can strengthen an institution when contracts and incentives promote capability transfer, transparency, interoperability and long-term outcomes rather than dependency on a vendor. Professional partnership is not a substitute for the public obligation to serve."
      },
      {
        "id": "asb-049",
        "type": "text",
        "content": "*Do not merely digitise the institution. Improve the institution through design.*"
      },
      {
        "id": "asb-050",
        "type": "heading",
        "content": "VIII. The Living Civilisation as a Design Brief",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-051",
        "type": "text",
        "content": "India is a living civilisation. For me, this is not a statement about adding traditional motifs to a contemporary interface. Our value systems should become visible in design decisions: whether we recognise families and communities as functional units, whether we respect relationships, and whether a system strengthens the capacity of people to care for one another."
      },
      {
        "id": "asb-052",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-07.webp",
        "metadata": {
          "alt": "Diagram of five concentric rings, from the centre outwards: individual (dignity and agency), family and community (relationships and responsibilities), institution (service and accountability), nation (shared civic infrastructure), civilisation (continuity and human futures)",
          "caption": "Conceptual model: relationships and institutions surround the individual; no ring overrides individual rights."
        }
      },
      {
        "id": "asb-053",
        "type": "text",
        "content": "A family may share financial responsibilities, care for elderly relatives, migrate for work or maintain homes across regions. A community may transmit skills, organise shared resources and provide trusted assistance. A digital service built on the fiction that every person always acts alone risks misunderstanding these realities."
      },
      {
        "id": "asb-054",
        "type": "text",
        "content": "Equally, relationships cannot be made compulsory. A person may need privacy from family members, independent access to benefits, or protection from exclusion within a community. Supporting relational life therefore means offering voluntary assistance and appropriate delegation while preserving individual choice, safety, consent and legal rights."
      },
      {
        "id": "asb-055",
        "type": "text",
        "content": "This understanding of the individual within multiple systems of belonging is the proposed Human Architecture of Scale. The diagram is a lens rather than a hierarchy of authority. A person may belong to several communities; institutions must respect people whose lives do not follow a customary pattern. Cultural continuity and personal liberty should reinforce one another."
      },
      {
        "id": "asb-056",
        "type": "text",
        "content": "*Civilisational values should shape the function of design, not merely its appearance.*"
      },
      {
        "id": "asb-057",
        "type": "heading",
        "content": "IX. Yogakshema: The Purpose of Public Infrastructure",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-058",
        "type": "text",
        "content": "The concept of Yogakshema offers me a way to articulate the higher purpose of design. In the Bhagavad Gita, 9.22 concerns divine care for devoted persons; commentarial traditions discuss securing what is lacking and preserving what has been gained [11]. I borrow that distinction as a contemporary ethical analogy, not as a claim that the verse prescribes a model of public administration."
      },
      {
        "id": "asb-059",
        "type": "text",
        "content": "A society’s infrastructure should help people attain what they need to live well, and sustain the conditions they have created. Access to opportunities is one dimension; continuity of livelihood, health, relationships and security is another. A service that merely enables a transaction may still fail to protect the longer arc of a human life."
      },
      {
        "id": "asb-060",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-08.webp",
        "metadata": {
          "alt": "Diagram: yoga (enable access, capability and opportunity) leads to kshema (sustain wellbeing, continuity and security)",
          "caption": "Yogakshema as an ethical analogy for enabling opportunities and sustaining wellbeing."
        }
      },
      {
        "id": "asb-061",
        "type": "text",
        "content": "I see connections here with Dharma as responsibility, Aucitya as contextual appropriateness, Seva as service, Lokasangraha as collective welfare, Ahimsa as the restraint of avoidable harm, Swadeshi as self-reliance, and Swarajya as autonomy. These are interpretive design commitments, not exhaustive definitions. Gita 3.20, for example, invokes Lokasangraha in connection with action [12]."
      },
      {
        "id": "asb-062",
        "type": "text",
        "content": "India’s digital transformation ought to enable stronger families, regional prosperity, cultural continuity, individual independence and care for the earth. The final purpose is not to be technologically advanced for its own sake, but to become a better society in which the highest aspirations of humanity find greater possibility."
      },
      {
        "id": "asb-063",
        "type": "text",
        "content": "*Design for what people can attain, and for what they can sustain.*"
      },
      {
        "id": "asb-064",
        "type": "heading",
        "content": "X. Five Dimensions of Population-Scale Design",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-065",
        "type": "text",
        "content": "I propose five dimensions through which a design team might examine a population-scale system. They are a working teaching framework, not a validated index or a substitute for domain expertise. Their purpose is to turn broad ideals into concrete questions about decisions."
      },
      {
        "id": "asb-066",
        "type": "text",
        "content": "*Proposed authorial framework; intended for iterative design critique and teaching.*\n**Scale.** Who experiences the multiplied effects?\n**Plurality.** Whose realities have been assumed away?\n**Sovereignty.** Can dependencies and power be governed?\n**Institutional maturity.** Who delivers, repairs and learns?\n**Conscience.** Whose dignity or agency is at stake?"
      },
      {
        "id": "asb-067",
        "type": "text",
        "content": "Scale asks how benefits and errors propagate, who is affected, and why. Plurality asks whether the service recognises diverse lived realities. Sovereignty asks whether technological dependencies are governable while personal autonomy and safeguards are preserved. Institutional maturity asks whether a capable organisation can deliver and recover when something fails. Conscience asks whether the people who bear consequences remain visible to those who decide."
      },
      {
        "id": "asb-068",
        "type": "text",
        "content": "Apply the dimensions at more than one layer: a service’s policy, its shared infrastructure, each interaction and its last-mile delivery. Where a national standard conflicts with regional practice, record the alternatives, explain what cannot vary and test the choices with people affected. Give the unresolved trade-off a responsible owner."
      },
      {
        "id": "asb-069",
        "type": "text",
        "content": "This is not a checklist to complete once at launch. It is a way to hold the billion and the one in mind together, over time. The real evaluation belongs in the lives of citizens, not only in the confidence of designers."
      },
      {
        "id": "asb-070",
        "type": "text",
        "content": "*Scale without plurality, maturity and conscience is not sufficient.*"
      },
      {
        "id": "asb-071",
        "type": "heading",
        "content": "XI. A Matrix of Effectiveness",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-072",
        "type": "text",
        "content": "Quantitative and qualitative measures must inform each other. At population scale, count valid attempts, completion, time, financial cost, recovery, exclusion and regional variation. Distinguish unique people from repeat transactions, and specify who is not represented in the data. Avoid collecting sensitive information without a defensible purpose."
      },
      {
        "id": "asb-074",
        "type": "text",
        "content": "Then leave the dashboard. Speak with citizens who succeeded, those who did not and those who never attempted the service. Visit frontline personnel, understand the workarounds they use, and study past interventions. A service that appears efficient may have transferred its workload to families, shopkeepers or local administrators."
      },
      {
        "id": "asb-075",
        "type": "text",
        "content": "The matrix below pairs possible measures with questions for field research. An institution should choose measures appropriate to its mandate, define failure severity and follow changes over years. Evaluation is incomplete unless it leads to decisions, responsibility and correction."
      },
      {
        "id": "asb-073",
        "type": "text",
        "content": "*Suggested measures and qualitative inquiry; not observed results or an operational performance score.*\n**Access & completion.** Who never began, and why?\n**Time & cost.** Whose labour or expenses are invisible?\n**Errors & recovery.** What does the person do after failure?\n**Distribution & trust.** Which groups and regions are underserved?\n**Long-term outcomes.** What changed in actual lives over time?"
      },
      {
        "id": "asb-076",
        "type": "text",
        "content": "I would measure a system not only through how often it is used but through confidence, reduction of unnecessary effort, protection of freedom and dignity, and the extent to which it improves lived outcomes. A statistically rare failure is still a human event."
      },
      {
        "id": "asb-077",
        "type": "text",
        "content": "*Measure the aggregate, then return to the person.*"
      },
      {
        "id": "asb-078",
        "type": "heading",
        "content": "XII. Formation for National Service",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-079",
        "type": "text",
        "content": "Designers who serve the nation require a disposition of service. I would rather see a student spend meaningful time inside a district office, a forest department, a government hospital or an agricultural institution than accumulate presentations about public systems without experiencing how they work."
      },
      {
        "id": "asb-080",
        "type": "text",
        "content": "The choice of domain should resonate with the student’s interests, abilities, cultural and social affinities. Exploring the work of forebears and the history of one’s community can help reveal a sense of vocation, but it must never prescribe a student’s profession through birth, caste, gender or inherited obligation. A person must be free to discover their own Svadharma."
      },
      {
        "id": "asb-081",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-09.webp",
        "metadata": {
          "alt": "Diagram: discover (disposition and domain), immerse (work alongside people), contribute (prototype, evaluate, return)",
          "caption": "A proposed educational trajectory for the Svadharma Design Programme."
        }
      },
      {
        "id": "asb-082",
        "type": "text",
        "content": "Let students work alongside practitioners, learn institutional constraints and encounter actual consequences. Teach constitutional principles, systems thinking, technology, ethics, public policy, economics and primary research through real questions. Assess the quality of judgement, humility, stewardship and sustained learning, not simply the polish of a prototype. The formative role of practitioners is discussed in [Article 003, The First Teachers](/blog/the-first-teachers)."
      },
      {
        "id": "asb-083",
        "type": "text",
        "content": "A national design mission could make this possible through fellowships, university partnerships, embedded design laboratories and long-term placements in public institutions. These are proposals, not existing programmes. The work must be grounded in sweat and dust, not confined to meetings and conferences. Private and public mentors should help young designers develop competence and moral courage together."
      },
      {
        "id": "asb-084",
        "type": "text",
        "content": "*National service is a disposition formed through real work.*"
      },
      {
        "id": "asb-085",
        "type": "heading",
        "content": "XIII. Studio Brief: Rations for the Worker Who Moved",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-086",
        "type": "text",
        "content": "**Proposed eight-week studio.** A fictional construction worker from Bihar is temporarily living in Delhi and is trying to obtain entitled foodgrains. A technical verification problem prevents the usual transaction. The design question is how an institution can make the next legitimate step clear and accessible without compromising safeguards."
      },
      {
        "id": "asb-087",
        "type": "text",
        "content": "The One Nation One Ration Card programme supports portability of existing ration entitlements; government guidance has also addressed non-denial for genuine beneficiaries in cases of technical authentication failure [13–14]. Students must verify current procedures with competent authorities rather than assume that every alternative is lawful or available in every setting."
      },
      {
        "id": "asb-088",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-10.webp",
        "metadata": {
          "alt": "Diagram: weeks 1–2, observe and understand; weeks 3–5, prototype legitimate paths; weeks 6–8, evaluate and document",
          "caption": "Proposed studio sequence; the worker is fictional and the prototype is not operational guidance."
        }
      },
      {
        "id": "asb-089",
        "type": "text",
        "content": "**Weeks 1–2:** Study the public service journey, portability guidance, operational constraints and aggregate failure arithmetic. With permission, observe or interview suitable community representatives and frontline practitioners. Work only with synthetic records, avoid biometric collection, and protect privacy."
      },
      {
        "id": "asb-090",
        "type": "text",
        "content": "**Weeks 3–5:** Design error explanations, an assistance and review pathway, and a respectful shopkeeper communication script. **Weeks 6–8:** Test comprehension, accessibility, recovery, perceived dignity and staff burden through hypothetical tasks. Propose a policy-and-interface note that makes responsibilities clear and identifies unresolved questions."
      },
      {
        "id": "asb-091",
        "type": "text",
        "content": "**Deliverables:** service blueprint, accessible prototype, evaluation plan, ethical reflection and a workshop with relevant experts. Do not implement or test real authentication workarounds. The broader citizen-centred failure analysis belongs in [Article 005, The Underserved Citizen](/blog/the-underserved-citizen)."
      },
      {
        "id": "asb-092",
        "type": "text",
        "content": "*The system is incomplete until the intended person can obtain legitimate assistance.*"
      },
      {
        "id": "asb-093",
        "type": "heading",
        "content": "XIV. The Billion and the One",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-094",
        "type": "text",
        "content": "The temptation in designing for a large population is to think exclusively in aggregates. The citizen dissolves into a metric, the metric into a dashboard, until the person at the far end of the system seems scarcely real. Yet in a civilisation of families, communities and institutions, that person is never merely an isolated data point."
      },
      {
        "id": "asb-095",
        "type": "text",
        "content": "The challenge I set for Indian design education is to make students capable of thinking across scales: the intimate human interaction, the frontline institution, the protocol, the nation and the longer civilisational future. Each carries a different responsibility. Together they require a designer whose ambition is matched by humility."
      },
      {
        "id": "asb-096",
        "type": "image",
        "content": "/blog/at-the-scale-of-a-billion/fig-11.webp",
        "metadata": {
          "alt": "Diagram: one person (dignity, freedom, relationships), shared systems (capability, care, accountability), a billion lives (plurality and collective flourishing)",
          "caption": "Design ambition must remain accountable to the lived experience of human beings."
        }
      },
      {
        "id": "asb-097",
        "type": "text",
        "content": "Digital public infrastructure can support opportunities that were previously out of reach. But the highest aspiration is the human one: to improve the conditions in which people can live meaningful lives, strengthen relationships, develop their capabilities, care for the earth and build a society worthy of future generations."
      },
      {
        "id": "asb-098",
        "type": "text",
        "content": "Do the arithmetic before dismissing the margin. Design the shared rails without erasing plurality. Seek sovereignty without surrendering conscience. Learn the realities of institutions before proposing to transform them. Remember that a government service belongs not to the interface, the designer or the institution, but to the public it is meant to serve."
      },
      {
        "id": "asb-099",
        "type": "text",
        "content": "*Hold the billion and the one in mind together.*"
      },
      {
        "id": "asb-100",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "asb-101",
        "type": "text",
        "content": "[1] UIDAI. About UIDAI (dated figure: 16 September 2025). [uidai.gov.in](https://uidai.gov.in/en/about-uidai)"
      },
      {
        "id": "asb-102",
        "type": "text",
        "content": "[2] NPCI. UPI Product Statistics, FY 2026–27, November 2026 row (24,715 million transactions). [npci.org.in](https://www.npci.org.in/product/upi/product-statistics?financialYear=2026-27)"
      },
      {
        "id": "asb-103",
        "type": "text",
        "content": "[3] Scott, J. C. (1998). Seeing Like a State. Yale University Press. [yalebooks.yale.edu](https://yalebooks.yale.edu/book/9780300246759/seeing-like-a-state/)"
      },
      {
        "id": "asb-104",
        "type": "text",
        "content": "[4] Ministry of Health and Family Welfare, PIB (24 May 2021). On-site/facilitated registration for ages 18–44. [pib.gov.in](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1721225&lang=2&reg=3)"
      },
      {
        "id": "asb-105",
        "type": "text",
        "content": "[5] Supreme Court of India (31 May 2021). In Re: Distribution of Essential Supplies and Services During Pandemic, order, Part E. [api.sci.gov.in](https://api.sci.gov.in/supremecourt/2021/11001/11001_2021_35_301_28040_Judgement_31-May-2021.pdf)"
      },
      {
        "id": "asb-106",
        "type": "text",
        "content": "[6] Constitution of India, Eighth Schedule. Legislative Department, Ministry of Law and Justice. [legislative.gov.in](https://www.legislative.gov.in/static/uploads/2025/08/7af1daa22d65f9d04c00ae9b9aa5a799.pdf#page=628)"
      },
      {
        "id": "asb-107",
        "type": "text",
        "content": "[7] Digital India BHASHINI Division. Vision and Mission. [bhashini.gov.in](https://bhashini.gov.in/vision-mission)"
      },
      {
        "id": "asb-108",
        "type": "text",
        "content": "[8] National e-Governance Division. Cooperation on India Stack / Digital Public Infrastructure. [negd.gov.in](https://negd.gov.in/press_release/india-has-signed-mou-agreements-with-23-countries-for-cooperation-on-digital-public-infrastructure-dpi/)"
      },
      {
        "id": "asb-109",
        "type": "text",
        "content": "[9] Nordic Institute for Interoperability Solutions. X-Road Technology Overview. [x-road.global](https://x-road.global/x-road-technology-overview)"
      },
      {
        "id": "asb-110",
        "type": "text",
        "content": "[10] UNDP (24 September 2024). UN releases Universal DPI Safeguards Framework. [undp.org](https://www.undp.org/press-releases/un-releases-universal-dpi-safeguards-framework-promote-safe-and-inclusive-digital-public-infrastructure)"
      },
      {
        "id": "asb-111",
        "type": "text",
        "content": "[11] Bhagavad Gita 9.22, text and multiple commentaries, IIT Kanpur Heritage. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/SBG/9.22)"
      },
      {
        "id": "asb-112",
        "type": "text",
        "content": "[12] Bhagavad Gita 3.20, text and multiple commentaries, IIT Kanpur Heritage. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/SBG/3.20)"
      },
      {
        "id": "asb-113",
        "type": "text",
        "content": "[13] Department of Food and Public Distribution, FAQ, One Nation One Ration Card. [dfpd.gov.in](https://dfpd.gov.in/faqs/en)"
      },
      {
        "id": "asb-114",
        "type": "text",
        "content": "[14] Ministry of Consumer Affairs, Food and Public Distribution, PIB (2020). Portability and non-denial guidance. [pib.gov.in](https://www.pib.gov.in/pressreleasepage.aspx?lang=2&prid=1601866&reg=48)"
      },
      {
        "id": "asb-115",
        "type": "heading",
        "content": "Research and authorship note",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "asb-116",
        "type": "text",
        "content": "Rural Karnataka and Goa observations are the author’s reported experiences; they are not representative studies. No claim is made that the author designed UPI, Aadhaar, CoWIN or the cited digital infrastructure. The illustrations, numerical scenarios, dimensions, teaching proposals and evaluation matrix are conceptual; the cover is AI-generated. The studio is fictional and requires qualified review. Sources checked 27 December 2026. Philosophical concepts are contemporary interpretations, not prescriptive religious or legal claims. Articles 015 and 024, mentioned in the text, are not yet published on this site."
      }
    ]
  },
  {
    "id": "canon-006",
    "title": "The Operator’s Console",
    "excerpt": "What qualifies us to design the consoles behind consequential public work, how should we support the people who use them, and what does conscience require when our instruments amplify institutional power?",
    "date": "December 27, 2026",
    "readTime": "11 min read",
    "tags": [
      "LEA & Defence",
      "Human Factors",
      "AI/ML"
    ],
    "category": "LEA & Defence",
    "slug": "the-operators-console",
    "image": "/blog/the-operators-console/cover.jpg",
    "content": [
      {
        "id": "toc-001",
        "type": "text",
        "content": "*On human judgement, institutional power and the conscience of consequential design*"
      },
      {
        "id": "toc-002",
        "type": "heading",
        "content": "I. The Person at the Console",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-003",
        "type": "text",
        "content": "There is a person who sits at a console in a room most of us will never enter, doing work most of us are glad someone is doing. The screen before them is dense with consequence. A missed detail may mean that a person in need is not found in time. A mistaken conclusion may fall on someone who did nothing. The stakes run in both directions."
      },
      {
        "id": "toc-004",
        "type": "text",
        "content": "I have spent a substantial part of my professional life designing for investigative and intelligence environments, often with restrictions on direct access to the people using the tools. What struck me was the sheer volume and diversity of information, the complexity of relationships between records, and how much interpretation still depended on human expertise."
      },
      {
        "id": "toc-005",
        "type": "image",
        "content": "/blog/the-operators-console/fig-01.webp",
        "metadata": {
          "alt": "Diagram: information (fragmented facts and relationships) leads to the console (an environment for reasoning), which leads to human judgement (decisions with consequences)",
          "caption": "Figure 1. The console as an intermediary between information and judgement."
        }
      },
      {
        "id": "toc-006",
        "type": "text",
        "content": "These operators have limited freedom to abandon the systems their institutions provide. They must work through interruptions, uncertainty, uneven information quality and the pressures of time. A design that satisfies a demonstration may prove inadequate in their actual working conditions."
      },
      {
        "id": "toc-007",
        "type": "text",
        "content": "A console is an environment for reasoning. It gives form to what a person can perceive, what they consider relevant, what they may trust and what they recognise as uncertain. Its influence extends beyond the person in the chair, to people who may never know the interface exists."
      },
      {
        "id": "toc-008",
        "type": "text",
        "content": "This essay asks what qualifies us to design such environments, how we should support the people who use them, and what conscience requires when the instruments we create amplify institutional power."
      },
      {
        "id": "toc-009",
        "type": "text",
        "content": "*The consequences of the interface extend beyond its user.*"
      },
      {
        "id": "toc-010",
        "type": "heading",
        "content": "II. When Responsibility Precedes Authority",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-011",
        "type": "text",
        "content": "When I joined the organisation, I expected to work alongside experienced designers under whose guidance I could develop my practice. Instead, I found a team composed predominantly of interns and junior designers. With around eight years of experience, I was the most senior designer in the team."
      },
      {
        "id": "toc-012",
        "type": "text",
        "content": "The responsibility was unprecedented for me. I had to develop an understanding of cybersecurity and investigative intelligence, establish design direction across several complex products, align engineering and design, earn management’s confidence and mentor young professionals. My own learning and the formation of the team had to happen concurrently."
      },
      {
        "id": "toc-013",
        "type": "text",
        "content": "The gaps extended beyond proficiency with design tools. They included domain understanding, research, visual fundamentals, systems thinking, independent judgement, communication and an awareness of the consequences of design decisions."
      },
      {
        "id": "toc-014",
        "type": "image",
        "content": "/blog/the-operators-console/fig-02.webp",
        "metadata": {
          "alt": "Diagram: learn the domain (research, curiosity and humility), develop the team (mentorship, critique and standards), enable ownership (independent judgement and responsibility)",
          "caption": "Figure 2. Leadership as a process of building independent capability."
        }
      },
      {
        "id": "toc-015",
        "type": "text",
        "content": "We sought to develop these capabilities through individual mentorship, collective critiques, independent research, shared design systems, structured documentation and greater ownership of work. I learned that a leader must continue to learn, and that credibility depends on understanding the domain in which one exercises authority."
      },
      {
        "id": "toc-016",
        "type": "text",
        "content": "The formation of independent thinkers became as important as the formation of a team. In a consequential environment, the design leader also has to cultivate ethical discernment: the ability to ask whether a technically possible intervention is appropriate, and to consider the responsibilities accompanying it."
      },
      {
        "id": "toc-017",
        "type": "text",
        "content": "This experience left me with an educational question that continues to guide my work: how do we prepare young designers for responsibilities that may far exceed what their education has prepared them for?"
      },
      {
        "id": "toc-018",
        "type": "heading",
        "content": "III. Familiarity as an Inherited Resource",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-019",
        "type": "text",
        "content": "One of our important design decisions was to build upon familiar interaction conventions found in widely used digital products, including Google’s and Microsoft’s productivity tools."
      },
      {
        "id": "toc-020",
        "type": "text",
        "content": "Operators already knew how to search, organise files and folders, navigate tables, work with documents, use contextual menus and keyboard shortcuts, and recognise common navigation patterns. That experience was an existing resource. Their work demanded attention, and they had little time to learn unfamiliar interaction models."
      },
      {
        "id": "toc-021",
        "type": "text",
        "content": "We deliberately preserved useful conventions to accommodate different levels of digital literacy, reduce training effort and support continuity across applications. We concentrated innovation on information architecture, visual representation, specialised workflows, cross-product consistency, cognitive ergonomics and AI-assisted interpretation."
      },
      {
        "id": "toc-022",
        "type": "image",
        "content": "/blog/the-operators-console/fig-03.webp",
        "metadata": {
          "alt": "Diagram: existing literacy (search, files and familiar conventions), transfer knowledge (reduce unnecessary learning), selective innovation (domain workflows, IA and visualisation)",
          "caption": "Figure 3. A proposed method of selective innovation."
        }
      },
      {
        "id": "toc-023",
        "type": "text",
        "content": "Informal observations and stakeholder feedback suggested that people became familiar with interfaces more readily, needed fewer explanations and appeared more confident. These observations encouraged us; we did not conduct a formal study, and they should not be reported as quantified improvements."
      },
      {
        "id": "toc-024",
        "type": "heading",
        "content": "IV. The Weight on the Screen",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-025",
        "type": "text",
        "content": "Information acquires meaning through context. A connection between records may be significant in one situation and incidental in another. Evidence, inference and speculation must remain distinguishable, even when they appear within the same environment."
      },
      {
        "id": "toc-026",
        "type": "text",
        "content": "Human factors offers a substantial body of knowledge for understanding these problems. Endsley’s model of situation awareness describes perception, comprehension and projection as distinct but related aspects of dynamic decision-making. [1] Working-memory research also points to a limited capacity under specific conditions; Cowan’s review suggests about four chunks on average in controlled circumstances, not a universal rule for every operator. [2]"
      },
      {
        "id": "toc-027",
        "type": "image",
        "content": "/blog/the-operators-console/fig-04.webp",
        "metadata": {
          "alt": "Diagram: perception (notice relevant information), comprehension (understand the context), projection (anticipate what may follow)",
          "caption": "Figure 4. Three levels of situation awareness, adapted conceptually from Endsley [1]."
        }
      },
      {
        "id": "toc-028",
        "type": "text",
        "content": "A clear screen supports recognition of relevant information without implying certainty. Familiar conventions reduce unnecessary learning, but must not make the consequences of an action ambiguous."
      },
      {
        "id": "toc-029",
        "type": "text",
        "content": "The 1979 Three Mile Island accident illustrates the importance of human-factors engineering. The US Nuclear Regulatory Commission identifies difficulties in interpreting plant conditions and describes subsequent changes in control-room design, operator training and emergency procedures. [3] The lesson is institutional as well as visual: the interface, procedures, training and technical system interact."
      },
      {
        "id": "toc-030",
        "type": "text",
        "content": "Evaluation should therefore extend beyond ease of use under ideal conditions. In controlled simulations, designers can consider interruptions, ambiguous information, competing demands, recognition of errors and perceived workload. NASA’s Task Load Index offers one established instrument for assessing subjective workload. [4]"
      },
      {
        "id": "toc-031",
        "type": "text",
        "content": "*Clarity is a safety property in consequential environments.*"
      },
      {
        "id": "toc-032",
        "type": "heading",
        "content": "V. Intelligence and Human Judgement",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-033",
        "type": "text",
        "content": "The emergence of artificial intelligence changes the relationship between an operator and the console. Systems increasingly organise information, offer interpretations and produce outputs that can appear remarkably confident. Their fluency, however, does not establish the truth of a conclusion."
      },
      {
        "id": "toc-034",
        "type": "text",
        "content": "Lisanne Bainbridge’s 1983 paper, *Ironies of Automation*, identified a difficulty that remains relevant: automating routine work can leave people responsible for the exceptional conditions in which their skills are both most needed and least practised. [5] The designer must consider whether oversight is meaningful in the circumstances in which a person is expected to exercise it."
      },
      {
        "id": "toc-035",
        "type": "image",
        "content": "/blog/the-operators-console/fig-05.webp",
        "metadata": {
          "alt": "Diagram: evidence (what is established), interpretation (what may be inferred), human judgement (assess, challenge and decide)",
          "caption": "Figure 5. AI-assisted interpretation must preserve distinctions between evidence and inference."
        }
      },
      {
        "id": "toc-036",
        "type": "text",
        "content": "In our work, technical possibilities and user requirements were not always aligned. Collaborative discussions with engineering, prototypes, design principles and alternative approaches helped us examine the problem from more than one perspective. The question was what would assist comprehension and judgement, and what longer-term consequences an intervention might produce."
      },
      {
        "id": "toc-037",
        "type": "text",
        "content": "A human being must have the opportunity to challenge a machine-generated interpretation and to recognise its limitations. The existence of an approval step alone does not establish that a person understands, controls or endorses the outcome."
      },
      {
        "id": "toc-038",
        "type": "text",
        "content": "The value of an intelligent interface lies in how well it supports the quality of human understanding. It should recognise the importance of context, reveal uncertainty appropriately, and maintain a meaningful distinction between what is established and what is inferred."
      },
      {
        "id": "toc-039",
        "type": "text",
        "content": "*Intelligence can assist judgement; it cannot absolve responsibility.*"
      },
      {
        "id": "toc-040",
        "type": "heading",
        "content": "VI. The Conscience of the Console",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-041",
        "type": "text",
        "content": "To design for state institutions is to design for power. A more usable instrument can make legitimate public service more effective, while also increasing the consequences of error or misuse. The designer must recognise both possibilities."
      },
      {
        "id": "toc-042",
        "type": "text",
        "content": "The person in the chair deserves a tool that respects their attention and supports their work. The citizen deserves a system in which institutional authority is bounded, exercised proportionately and subject to meaningful review."
      },
      {
        "id": "toc-043",
        "type": "text",
        "content": "Conscience in this domain has concrete implications. Privacy, transparent limitations, proportionate authorisation, review and correction are design concerns. They must be considered alongside operational clarity. A safeguard should be evaluated in context: if it becomes so routine that people ignore it, or obstructs legitimate activity without protecting anyone, its intended purpose has not been met."
      },
      {
        "id": "toc-044",
        "type": "text",
        "content": "**Figure 6.** Conscience as a relationship between design and governance.\n**Operational clarity.** Respect attention and support comprehension.\n**Bounded authority.** Build proportionate safeguards and privacy.\n**Institutional review.** Distribute accountability and enable correction."
      },
      {
        "id": "toc-045",
        "type": "text",
        "content": "Yet accountability has its own difficulty. Madeleine Clare Elish describes the moral crumple zone: the human operator who bears responsibility when control and agency are distributed across a complex automated system. [6] The person at the console may be easier to identify than the designers, managers or commissioners whose decisions shaped the circumstances of a failure."
      },
      {
        "id": "toc-046",
        "type": "text",
        "content": "A responsible institution considers the consequences of system design throughout development and deployment. It must create conditions in which people can raise concerns, question assumptions and correct errors. Responsibility must follow actual authority and influence."
      },
      {
        "id": "toc-047",
        "type": "text",
        "content": "The interface can contribute to these conditions, but ethical design cannot replace institutional governance."
      },
      {
        "id": "toc-048",
        "type": "heading",
        "content": "VII. Four Duties of Consequential Design",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-049",
        "type": "text",
        "content": "I propose four duties as a way to examine the quality of consequential interfaces. They extend ordinary questions of usability towards the people and institutions affected by the system."
      },
      {
        "id": "toc-050",
        "type": "text",
        "content": "**Figure 7.** Four proposed duties, offered as a design-review framework.\n**Clarity.** Support comprehension and informed judgement.\n**Restraint.** Bound authority and protect affected people.\n**Recoverability.** Make errors visible and support correction.\n**Accountability.** Keep responsibility distributed and reviewable."
      },
      {
        "id": "toc-051",
        "type": "text",
        "content": "Clarity supports the operator’s ability to understand. Restraint concerns the boundaries of legitimate authority. Recoverability recognises that human and technical systems can fail. Accountability asks whether the people who exercise influence can also be held responsible for it."
      },
      {
        "id": "toc-052",
        "type": "text",
        "content": "These duties sometimes come into tension. A safeguard that slows a time-sensitive task may create another harm; an interface that favours speed without regard for consequences may be equally deficient. Designers must examine these trade-offs with domain experts and affected stakeholders."
      },
      {
        "id": "toc-053",
        "type": "text",
        "content": "This is a proposed framework, grounded in professional experience and informed by human-factors and socio-technical research. Its usefulness and limitations require further evaluation through controlled studies and ethical review."
      },
      {
        "id": "toc-054",
        "type": "heading",
        "content": "VIII. The Person on Both Sides",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-055",
        "type": "text",
        "content": "In designing for an operator, it is easy to concentrate on the person who interacts directly with the interface. Yet the citizen affected by a decision is also a stakeholder, even when they never see the system."
      },
      {
        "id": "toc-056",
        "type": "text",
        "content": "India’s Dial 112 Emergency Response Support System offers a concrete expression of this relationship. The Ministry of Home Affairs describes a unified emergency-response initiative intended to improve access to emergency assistance. [7] The citizen who seeks help and the person who interprets their situation occupy different sides of a service. The purpose of the service cannot be understood by examining the interface alone."
      },
      {
        "id": "toc-057",
        "type": "text",
        "content": "A second lesson comes from the 2018 Hawaii false emergency alert. The Federal Communications Commission’s investigation identified deficiencies in safeguards and organisational practices, and recommended measures to prevent and promptly correct inaccurate public alerts. [8] The public experienced fear and uncertainty, although the event originated within an institutional system they could neither see nor control."
      },
      {
        "id": "toc-058",
        "type": "image",
        "content": "/blog/the-operators-console/fig-06.webp",
        "metadata": {
          "alt": "Diagram: within institutional responsibility, the operator uses the system, the console mediates decisions and the citizen experiences the consequences",
          "caption": "Figure 8. Two people, one institutional system; conceptual model."
        }
      },
      {
        "id": "toc-059",
        "type": "text",
        "content": "Design evaluation must therefore ask what happens to the person outside the room. Operational convenience is only one of the values a public institution must uphold."
      },
      {
        "id": "toc-060",
        "type": "heading",
        "content": "IX. Power, Technology and Conscience",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-061",
        "type": "text",
        "content": "There is a familiar saying, remembered by many through Spider-Man: with great power comes great responsibility."
      },
      {
        "id": "toc-062",
        "type": "text",
        "content": "The state, law enforcement and security institutions possess tremendous power over society. Artificial intelligence is expanding human technological capability so rapidly that some of its possibilities can feel almost godlike. The question that concerns me is whether we are sufficiently prepared, as human beings, to exercise such capability."
      },
      {
        "id": "toc-063",
        "type": "text",
        "content": "Technical competence alone cannot qualify us to wield extraordinary power. There must be a corresponding cultivation of moral conscience, discernment and responsibility."
      },
      {
        "id": "toc-064",
        "type": "text",
        "content": "Where does this conscience come from? I believe it emerges from the lived realities of human relationships: belonging to a family, caring for another person, experiencing vulnerability, feeling affection and understanding what it means to love and to be loved."
      },
      {
        "id": "toc-065",
        "type": "text",
        "content": "A person represented as a record within an information system also belongs to a world of relationships. They may be someone’s child, parent, sibling, friend or companion. Their life extends far beyond what can be represented on a screen."
      },
      {
        "id": "toc-066",
        "type": "image",
        "content": "/blog/the-operators-console/fig-07.webp",
        "metadata": {
          "alt": "Diagram: a record beside a person in relationships of family, friends, care and community. A life extends beyond what a screen can represent",
          "caption": "Figure 9. A conceptual distinction between a record and the whole human being."
        }
      },
      {
        "id": "toc-067",
        "type": "text",
        "content": "The abstractions of data, intelligence and institutional efficiency must continually be reconciled with this larger human reality. We do not want to create a world without love. The technologies we design now will shape the environments in which future generations learn, work, relate to one another and experience their humanity."
      },
      {
        "id": "toc-068",
        "type": "text",
        "content": "For me, this is the deepest question of design: what kind of world are we creating, and what kind of human beings are we becoming in the process?"
      },
      {
        "id": "toc-069",
        "type": "heading",
        "content": "X. Discernment and Collective Welfare",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-070",
        "type": "text",
        "content": "Indian philosophical traditions offer a vocabulary through which I can reflect on this question. I approach these concepts as contemporary design lenses rather than as historical equivalents of modern human-factors theories."
      },
      {
        "id": "toc-071",
        "type": "text",
        "content": "**Viveka**, discernment, invites attention to the distinction between evidence and inference, possibility and appropriateness. **Dharma**, in its many meanings, invites consideration of responsibility within relationships and institutions. **Saṃyama**, interpreted here as disciplined self-restraint, offers a lens on the exercise of capability."
      },
      {
        "id": "toc-072",
        "type": "text",
        "content": "**Prema**, love, returns the designer to the human relationships that give institutional safeguards a deeper purpose. And **lokasaṅgraha**, appearing in the Bhagavad Gītā’s discussion of action in chapter 3, verse 20, invites reflection on responsibility for the wider social order. [9]"
      },
      {
        "id": "toc-073",
        "type": "text",
        "content": "**Figure 10.** Five philosophical lenses interpreted for contemporary design.\n**Viveka.** Distinguish what is possible from what is appropriate.\n**Dharma.** Recognise responsibility within relationships and institutions.\n**Saṃyama.** Exercise capability with disciplined self-restraint.\n**Prema.** Keep human relationships and care at the centre.\n**Lokasaṅgraha.** Consider collective welfare and wider social order."
      },
      {
        "id": "toc-074",
        "type": "text",
        "content": "These interpretations do not replace constitutional protections, democratic oversight, human rights or empirical evaluation. Public institutions serve diverse populations, and their responsibilities must remain intelligible and accountable to everyone affected."
      },
      {
        "id": "toc-075",
        "type": "text",
        "content": "Design education must cultivate not only competence, research and technological fluency, but also curiosity, humility, patience, independent judgement and emotional maturity. Designers must recognise the limits of their knowledge and the consequences of the systems they create."
      },
      {
        "id": "toc-076",
        "type": "text",
        "content": "*The cultivation of capability must be accompanied by the cultivation of conscience.*"
      },
      {
        "id": "toc-077",
        "type": "heading",
        "content": "XI. Designing for Consequence",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-078",
        "type": "text",
        "content": "This is a proposed studio for advanced design education: ten weeks of interdisciplinary inquiry into consequential interfaces, human factors and institutional responsibility. This studio could contribute to the developing Svadharma Design Programme. It is a proposal awaiting pedagogical evaluation."
      },
      {
        "id": "toc-079",
        "type": "text",
        "content": "**Figure 11.** The proposed ten-week studio sequence.\n**Weeks 1–2: Context and institutions.** Study public incident reports, stakeholder relationships and ethical responsibilities.\n**Weeks 3–4: Human factors.** Explore attention, workload, uncertainty and accessibility using fictional materials.\n**Week 5: Ethical analysis.** Identify tensions between operational needs, citizen welfare and institutional authority.\n**Weeks 6–7: Design exploration.** Compare fictional interface concepts, critique assumptions and document trade-offs.\n**Weeks 8–9: Controlled evaluation.** Assess comprehension, perceived workload, error recognition and recovery in a safe simulation.\n**Week 10: Critical review.** Defend decisions, limitations and proposed safeguards through evidence and reflection."
      },
      {
        "id": "toc-080",
        "type": "text",
        "content": "Students should use synthetic scenarios and data. No live operational systems, personal records or confidential materials are required. Domain specialists, human-factors researchers and educators could review the curriculum and its ethical assumptions before piloting."
      },
      {
        "id": "toc-081",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "toc-082",
        "type": "text",
        "content": "[1] Endsley, M. R. (1995). Toward a theory of situation awareness in dynamic systems. *Human Factors*, 37(1), 32–64. [doi.org](https://doi.org/10.1518/001872095779049543)"
      },
      {
        "id": "toc-083",
        "type": "text",
        "content": "[2] Cowan, N. (2001). The magical number 4 in short-term memory: A reconsideration of mental storage capacity. *Behavioral and Brain Sciences*, 24(1), 87–114. [doi.org](https://doi.org/10.1017/S0140525X01003922)"
      },
      {
        "id": "toc-084",
        "type": "text",
        "content": "[3] US Nuclear Regulatory Commission. Backgrounder on the Three Mile Island accident. [nrc.gov](https://www.nrc.gov/regulations-legislation/fact-sheets-brochures/backgrounder-on-the-three-mile-island-accident)"
      },
      {
        "id": "toc-085",
        "type": "text",
        "content": "[4] NASA. Task Load Index (TLX): Human Systems Integration Division. [nasa.gov](https://www.nasa.gov/human-systems-integration-division/nasa-task-load-index-tlx/)"
      },
      {
        "id": "toc-086",
        "type": "text",
        "content": "[5] Bainbridge, L. (1983). Ironies of automation. *Automatica*, 19(6), 775–779. [doi.org](https://doi.org/10.1016/0005-1098(83)90046-8)"
      },
      {
        "id": "toc-087",
        "type": "text",
        "content": "[6] Elish, M. C. (2019). Moral crumple zones: Cautionary tales in human-robot interaction. *Engaging Science, Technology, and Society*, 5, 40–60. [doi.org](https://doi.org/10.17351/ests2019.260)"
      },
      {
        "id": "toc-088",
        "type": "text",
        "content": "[7] Ministry of Home Affairs, Government of India. Dial 112 Emergency Response Support System (ERSS). [mha.gov.in](https://www.mha.gov.in/emergency-response-support-system-erss)"
      },
      {
        "id": "toc-089",
        "type": "text",
        "content": "[8] Federal Communications Commission (April 2018). Hawaii Emergency Management Agency January 13, 2018 False Alert: Report and Recommendations. [docs.fcc.gov](https://docs.fcc.gov/public/attachments/DOC-350119A1.pdf)"
      },
      {
        "id": "toc-090",
        "type": "text",
        "content": "[9] *Bhagavad Gītā*, 3.20. Sanskrit text and translations, Heritage IIT Kanpur. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/SBG/3.20)"
      },
      {
        "id": "toc-091",
        "type": "heading",
        "content": "Research notes",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "toc-092",
        "type": "text",
        "content": "Author’s note: professional experiences are first-person reflections. Observed outcomes were informal; the proposed frameworks and studio have not been formally validated. Diagrams are explanatory. The cover is a conceptual illustration, AI-generated; not an actual facility."
      }
    ]
  },
  {
    "id": "canon-005",
    "title": "The Underserved Citizen",
    "excerpt": "On designing for people public systems fail to notice, and what that work demands.",
    "date": "December 27, 2026",
    "readTime": "14 min read",
    "tags": [
      "Public Systems",
      "Design Philosophy",
      "Design Education"
    ],
    "category": "DPI & Governance",
    "slug": "the-underserved-citizen",
    "image": "/blog/the-underserved-citizen/cover.jpg",
    "content": [
      {
        "id": "tuc-001",
        "type": "heading",
        "content": "I. The Citizen I Never See",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-002",
        "type": "text",
        "content": "Some years ago I worked on a forest monitoring system concerned with tiger protection. The work encompassed wildlife conservation, the reduction of human–animal conflict, support for forest department personnel and the monitoring of ecological activity. My contribution involved design leadership, information architecture, user experience, data visualisation and collaboration with engineers and domain specialists."
      },
      {
        "id": "tuc-003",
        "type": "text",
        "content": "The person immediately before us in the design process was the forest department operator. Beyond that person were lives and environments that did not appear before us as users: people living near forests, agricultural communities, livestock, wildlife and the ecosystems on which they depend. The system’s interface was only one point of contact with this wider world."
      },
      {
        "id": "tuc-004",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-01.webp",
        "metadata": {
          "alt": "Diagram: the operator (immediate user) leads to the institution (action and responsibility), which leads to community and ecology (indirectly affected)",
          "caption": "The users of an interface and the people affected by it need not be the same."
        }
      },
      {
        "id": "tuc-005",
        "type": "text",
        "content": "Much of my understanding of the people living around the forest came through domain experts, institutional stakeholders and my own familiarity with rural India. Direct engagement was limited. I cannot claim to have understood their experiences as fully as someone who had lived alongside them or undertaken sustained field research. That limitation is itself a central lesson of the work."
      },
      {
        "id": "tuc-006",
        "type": "text",
        "content": "Designing for a person at a console is important, but the person affected by a decision may never see its screen. This is the relationship I examine further in [Article 006, The Operator’s Console](/blog/the-operators-console). The underserved citizen is often beyond the boundaries of the interface. We must extend the scope of our inquiry to the lives for which the system was built."
      },
      {
        "id": "tuc-007",
        "type": "text",
        "content": "*The boundaries of the interface are not the boundaries of responsibility.*"
      },
      {
        "id": "tuc-008",
        "type": "heading",
        "content": "II. The Intelligence We Fail to See",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-009",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-02.webp",
        "metadata": {
          "alt": "Illustration of two men building a wall of red laterite blocks at a rural house",
          "caption": "Conceptual illustration of rural craftsmanship; not a photograph or depiction of Loka Mama."
        }
      },
      {
        "id": "tuc-010",
        "type": "text",
        "content": "At Kuteeram, where I am developing a small rural settlement, a shortage of labour challenged the progress of our cottage. Loka Mama, a senior mistry from the village, stepped in with remarkable self-driven effort to help build it. What stayed with me was the initiative: knowledge, responsibility and care expressed through action, not a formal qualification or an impressive designation."
      },
      {
        "id": "tuc-011",
        "type": "text",
        "content": "The experience is modest but instructive. Rural intelligence cannot be understood simply by measuring digital literacy, formal education or economic status. People accumulate experience through cultivation, building, seasonal changes, human relationships and the repeated demands of ordinary life. It is a knowledge that is frequently practical, embodied and situated."
      },
      {
        "id": "tuc-012",
        "type": "text",
        "content": "Their aspirations are fundamentally human: marriage, raising children, their education, grandchildren, building a house, farming, food and clothing. These aspirations are neither lesser than urban aspirations nor necessarily opposed to contemporary technology. They remind me that a design must begin with what people value, not with the lifestyle a designer assumes they should desire."
      },
      {
        "id": "tuc-013",
        "type": "text",
        "content": "I wish to approach rural India as a place of tremendous human, cultural and ecological value. The possibility of affordable living, wellbeing, meaningful livelihoods and generational prosperity deserves serious study; it is not an assumption that every rural household already enjoys such circumstances. Inequality, insecurity and inadequate infrastructure remain real. I explore the wider rural economy in Article 012, The Village as a System."
      },
      {
        "id": "tuc-014",
        "type": "text",
        "content": "*Digital literacy is not a measure of human intelligence.*"
      },
      {
        "id": "tuc-015",
        "type": "heading",
        "content": "III. Not the Middle, the Margin",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-016",
        "type": "text",
        "content": "Every design rests on assumptions: about language, the device a person possesses, the time at their disposal, the documents they can obtain and the knowledge they can bring to a task. When these assumptions go unexamined, they tend to resemble the circumstances familiar to the people making the service."
      },
      {
        "id": "tuc-017",
        "type": "text",
        "content": "A person with a private smartphone, stable connectivity and experience of filling forms may understand a system quite differently from someone borrowing a device, choosing between work and a journey to an office, or depending on a relative to interpret an instruction. The same screen creates different demands upon different lives."
      },
      {
        "id": "tuc-018",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-03.webp",
        "metadata": {
          "alt": "Diagram: formal provision (a service exists), real capability (means, time and support), actual access (the person receives it)",
          "caption": "Access involves more than the availability of an interface."
        }
      },
      {
        "id": "tuc-019",
        "type": "text",
        "content": "This is why I regard people with limited digital literacy, agricultural labourers, tribal communities, small entrepreneurs, women with limited access to technology and citizens facing complex institutions as central to design inquiry. They are not a single category. Their circumstances, abilities, aspirations and preferences differ."
      },
      {
        "id": "tuc-020",
        "type": "text",
        "content": "The capability approach distinguishes formal provision from people’s substantive opportunities [5]. In public design, the question is not simply whether a service has been made available, but whether a person has the real means to obtain it. An accessible standard is necessary, and a path of assistance may also be necessary. I develop the distinction between equal rights and differentiated means in Article 009, Adhikāra-Bheda: Inclusion, Done Honestly."
      },
      {
        "id": "tuc-021",
        "type": "text",
        "content": "Universal design offers an important ambition: broad usability without unnecessary adaptation [10]. But no one interface will resolve every circumstance. Multiple equally dignified pathways may be required."
      },
      {
        "id": "tuc-022",
        "type": "text",
        "content": "*The margin is not an edge case when a right is at stake.*"
      },
      {
        "id": "tuc-023",
        "type": "heading",
        "content": "IV. The Failures No Dashboard Shows",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-024",
        "type": "text",
        "content": "At population scale a service can register successful enrolments, authentication events and completed transactions while overlooking people who never arrived, were turned away or abandoned the process. A dashboard cannot report what its underlying system never asks it to collect."
      },
      {
        "id": "tuc-025",
        "type": "text",
        "content": "In 2017 the death of Santoshi Kumari in Jharkhand became a public controversy. Scroll reported the family’s account that they had been denied foodgrain after their ration card was cancelled in connection with Aadhaar linkage; officials disputed the reported cause of death [2]. The conflicting accounts should not be collapsed into a definitive causal claim. The case nevertheless demands attention to hardship, remedy and the ability of eligible households to obtain food."
      },
      {
        "id": "tuc-026",
        "type": "text",
        "content": "*A service’s recorded activity is not the whole experience of the population.*\n**Recorded events.** Enrolment, completed transactions\n**Missing experiences.** Non-arrival, interruption, denial, abandonment\n**Institutional learning.** Investigate, correct, evaluate again"
      },
      {
        "id": "tuc-027",
        "type": "text",
        "content": "Evidence from Muralidharan, Niehaus and Sukhtankar’s study of biometric identity requirements in welfare programmes is instructive [1]. Their working-paper abstract reports that corruption fell but legitimate beneficiaries also experienced substantial loss of access during the reforms. The authors associate adverse effects particularly with the way the transition was managed. This is neither a rejection of digital identity nor an unqualified endorsement. It is a demonstration of the importance of implementation."
      },
      {
        "id": "tuc-028",
        "type": "text",
        "content": "In India, the National Food Security Act provides for grievance redressal structures [3]. The existence of a mechanism and a citizen’s actual ability to use it are distinct questions. This is a design question across policy, technology and administration, not merely a question about an error message."
      },
      {
        "id": "tuc-029",
        "type": "text",
        "content": "The mathematics of small exclusions at scale is explored in [Article 007, At the Scale of a Billion](/blog/at-the-scale-of-a-billion); the design of a reasoned adverse decision in Article 029, Removed Without a Reason."
      },
      {
        "id": "tuc-030",
        "type": "text",
        "content": "*Count the people who were not served, not only the people who were.*"
      },
      {
        "id": "tuc-031",
        "type": "heading",
        "content": "V. Passing the Audit, Failing the Person",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-032",
        "type": "text",
        "content": "I have come to regard an accessibility audit as an essential but incomplete element of a public service review. A compliant screen can still form part of a service whose language, eligibility rules, documents, office hours or required actions are inaccessible to an actual person. Such a difficulty may arise before they encounter the interface, or well after they leave it."
      },
      {
        "id": "tuc-033",
        "type": "text",
        "content": "The W3C recommends involving people in accessibility evaluation as well as evaluating conformance [4]. This is particularly useful for distinguishing a technical requirement from the experience of achieving a task. The two are complementary; one cannot replace the other."
      },
      {
        "id": "tuc-034",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-04.webp",
        "metadata": {
          "alt": "Diagram: conformance (meets standards), comprehension (understands what to do), completion (receives intended outcome)",
          "caption": "A proposed distinction for evaluation; retain standards while examining actual use."
        }
      },
      {
        "id": "tuc-035",
        "type": "text",
        "content": "Consider a hypothetical citizen who has successfully opened a welfare application on a borrowed phone, but encounters a required document she cannot obtain. A technically readable form does not solve the missing document. A design team must ask whether the requirement is necessary, whether an appropriate alternative is available and whether the person knows how to proceed."
      },
      {
        "id": "tuc-036",
        "type": "text",
        "content": "Public institutions should provide clear paths for interrupted applications, appropriate assisted access and a route to contest decisions. GOV.UK’s service manual describes assisted digital support [6]; India’s UPI123Pay shows an effort to provide payment options for feature-phone users [9]. Neither example establishes that all barriers have disappeared. They illustrate the importance of more than one route to a service."
      },
      {
        "id": "tuc-037",
        "type": "text",
        "content": "Comprehension is equally important in transactions with lifelong consequences, as I discuss in Article 030, The Loan Card. A screen may be readable without the decision it asks a person to make being intelligible."
      },
      {
        "id": "tuc-038",
        "type": "text",
        "content": "*Compliance is a beginning. The citizen’s experience is the test.*"
      },
      {
        "id": "tuc-039",
        "type": "heading",
        "content": "VI. Trust Is Already There",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-040",
        "type": "text",
        "content": "One of the things I admire about rural life is the way families and communities often depend on one another. People organise work, share knowledge and obtain assistance through relationships that are familiar to them. Trust flows through these networks; it is not something a new application can simply manufacture."
      },
      {
        "id": "tuc-041",
        "type": "text",
        "content": "When institutions bring services to a village, they should understand the social infrastructure already present. Gram Panchayats, self-help groups, teachers, community health workers, farmer collectives, cooperatives, local entrepreneurs and community organisations can all provide valuable points of engagement. I would begin, as a design learner, with my own native village. Where relevant and welcomed, its Gram Devata or Gram Devi traditions may also help us understand the cultural fabric."
      },
      {
        "id": "tuc-042",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-05.webp",
        "metadata": {
          "alt": "Diagram: a public institution reaches the citizen experience through trusted social networks, with a separate route of direct access, and feedback returns from the citizen to the institution",
          "caption": "Trusted networks can support access; independent routes protect choice and dignity."
        }
      },
      {
        "id": "tuc-043",
        "type": "text",
        "content": "Yet a village is not a single harmonious unit. Social structures may be difficult to change, and communities contain inequalities of status, caste, gender and influence. Working through a trusted network must never mean requiring an individual’s dependence on a single family, community group or gatekeeper. We must engage across sections of village society, preserve privacy and offer direct and independent access."
      },
      {
        "id": "tuc-044",
        "type": "text",
        "content": "Institutions also need feedback that travels back from the community. The most basic requirement is listening to people regardless of stature. The MGNREGA social-audit framework provides a relevant example of formalised community involvement in examining implementation and accountability [7]. How such mechanisms work in practice must be studied, rather than assumed."
      },
      {
        "id": "tuc-045",
        "type": "text",
        "content": "*Work with existing trust. Do not turn trust into compulsory dependency.*"
      },
      {
        "id": "tuc-046",
        "type": "heading",
        "content": "VII. The Slow Work of Institutional Learning",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-047",
        "type": "text",
        "content": "A large scheme is conceived with a purpose, announced, implemented and frequently measured through its reach. What interests me is the seriousness with which we observe how that purpose is actually realised over years. Policy intent, implementation and lived experience can diverge. It is that divergence which must become visible to the institution."
      },
      {
        "id": "tuc-048",
        "type": "text",
        "content": "The absence of a primary research mindset, weak incentives for excellence and rigid social structures can make it difficult to acknowledge bad design. A designer’s role is to listen, identify failures, present evidence, offer alternatives and recognise the limits of their own authority. The work requires collaboration with the people who can change the conditions beyond the screen."
      },
      {
        "id": "tuc-049",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-06.webp",
        "metadata": {
          "alt": "Diagram: listen (across the village), observe (actual outcomes), correct (institutional response), return (assess over time), then back to listen",
          "caption": "Proposed feedback loop: listening must lead to a response and further evaluation."
        }
      },
      {
        "id": "tuc-050",
        "type": "text",
        "content": "Regular field engagement, independent research, regional-language feedback, participatory evaluation, longitudinal studies and effective grievance redressal are ways to bring information back into decision-making. Ask not only how many people registered, but who completed a service, who needed help, who gave up and whether a correction actually reached them. These are proposed measures, not results from a programme I have evaluated."
      },
      {
        "id": "tuc-051",
        "type": "text",
        "content": "Patience is essential. Every small systemic change may be painfully slow. We should study past work, anticipate foreseeable failure through immersion, observe effectiveness over time and use evidence to improve the service rather than assuming that good intentions guarantee good outcomes."
      },
      {
        "id": "tuc-052",
        "type": "text",
        "content": "This relation to time is as significant in systems design as it is in designing with the land; I explore it in Article 013, The Long Clock of the Land."
      },
      {
        "id": "tuc-053",
        "type": "text",
        "content": "*Excellence must be rewarded by evidence of human benefit.*"
      },
      {
        "id": "tuc-054",
        "type": "heading",
        "content": "VIII. Aucitya and the Dignity of the Citizen",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-055",
        "type": "text",
        "content": "The citizen comes first. I use the idea of *aucitya*, appropriateness, as a contemporary design lens: a decision must be appropriate to the dignity of the people we intend to serve, their capabilities and circumstances, and the consequences it may bring. Its wider philosophical context is discussed in [Article 004, Designing from Our Own Ground](/blog/designing-from-our-own-ground)."
      },
      {
        "id": "tuc-056",
        "type": "text",
        "content": "An urban designer must not mistake unfamiliarity with software for a lack of intelligence, or limited economic resources for cultural backwardness. The aim is not to impose our own aspirations upon the people we encounter, but to recognise their aspirations and the means by which they may realise them."
      },
      {
        "id": "tuc-057",
        "type": "text",
        "content": "*Aucitya as an interpretive lens for consequential public design.*\n**Dignity.** Who is served?\n**Appropriateness.** What fits this circumstance?\n**Consequence.** What does it enable or prevent?"
      },
      {
        "id": "tuc-058",
        "type": "text",
        "content": "Gandhi’s talisman asks us to consider whether a contemplated action will benefit the poorest and weakest person we have encountered and restore some control over their life [8]. For me, this is not a substitute for evidence or public rights. It is a moral discipline that can accompany research, standards and accountability."
      },
      {
        "id": "tuc-059",
        "type": "text",
        "content": "Human beings will have their human difficulties. A good design should not depend on everyone behaving flawlessly. I would like it to create conditions in which the best of human intentions have a greater chance of prevailing. Through immersion we may cultivate an intuitive sense of likely difficulties, but intuition must remain open to evidence, disagreement and correction."
      },
      {
        "id": "tuc-060",
        "type": "text",
        "content": "The accomplishment of design is not merely the elimination of friction. Some safeguards, deliberations and respectful human encounters are valuable. The deeper question is whether the arrangements we make support agency, care and justice."
      },
      {
        "id": "tuc-061",
        "type": "text",
        "content": "*Good design should give the best of human intentions a greater chance of prevailing.*"
      },
      {
        "id": "tuc-062",
        "type": "heading",
        "content": "IX. Five Duties of Consequential Inclusion",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-063",
        "type": "text",
        "content": "I propose these five duties as a way of examining public-service design. They are a contemporary synthesis of my professional and personal reflections, not a validated instrument. Their purpose is to move beyond nominal inclusion towards an enquiry into the conditions through which people can genuinely benefit."
      },
      {
        "id": "tuc-064",
        "type": "text",
        "content": "*Proposed framework for consequential inclusion; requires field evaluation.*\n**Visibility.** Identify people missing from the system’s view.\n**Immersion.** Learn everyday realities, relationships and constraints.\n**Capability.** Create practical, dignified routes to access.\n**Dignity.** Respect individual intelligence, choice and agency.\n**Accountability.** Follow consequences and correction over time."
      },
      {
        "id": "tuc-065",
        "type": "text",
        "content": "The duties are related. Visibility without immersion risks reducing people to categories. Immersion without respect can become intrusive. Capability without dignity can impose a dependency that diminishes autonomy. Accountability without real feedback can measure the wrong things. The framework must therefore be applied with people, not merely to them."
      },
      {
        "id": "tuc-066",
        "type": "text",
        "content": "To test its usefulness, a team could examine a service journey alongside community participants and staff, identify unresolved barriers and agree on measurable outcomes. Compare different affected groups and avoid collection of unnecessary personal data. A successful review would need to examine whether alterations actually increase access, and whether they introduce new harms elsewhere."
      },
      {
        "id": "tuc-067",
        "type": "text",
        "content": "This framework concerns inclusion; for the design of institutional operator interfaces I propose complementary duties in [Article 006, The Operator’s Console](/blog/the-operators-console)."
      },
      {
        "id": "tuc-068",
        "type": "heading",
        "content": "X. Society as the Extended Campus",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-069",
        "type": "text",
        "content": "Design education cannot be restricted to the geography of a campus. A school may be rooted in one place, but the realities for which its students will design are dispersed across the society. Students must learn to enter different environments with curiosity, patience and humility."
      },
      {
        "id": "tuc-070",
        "type": "text",
        "content": "I would like a foundational form of immersion to begin in a student’s own native village or a community they can engage with responsibly. Learning should include the ordinary routines of life: cooking, washing, watering fields, understanding the work of artisans and families, observing how people care for each other and for the earth. Participation should be invited, respectful and proportionate; the community is not a laboratory."
      },
      {
        "id": "tuc-071",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-07.webp",
        "metadata": {
          "alt": "Diagram: the design school as a learning anchor, connected to villages, public institutions, farms and ecology, and artisans and families",
          "caption": "The school as an anchor for learning across communities, institutions and environments."
        }
      },
      {
        "id": "tuc-072",
        "type": "text",
        "content": "The learner must engage beyond the most visible and influential people, seek multiple perspectives and make their assumptions explicit. They should understand household economies, infrastructure, institutional processes, languages, and the relationship between labour, time and resources. They should return after the intervention to learn what it enabled and what it did not."
      },
      {
        "id": "tuc-073",
        "type": "text",
        "content": "The student should be assessed not merely on the elegance of a portfolio, but on the quality of primary research, ethical judgement, the accuracy of the problem framing and the willingness to revise a design. These concerns extend the educational arguments in [Article 002, Training Designers for the Rooms That Matter](/blog/training-designers-for-the-rooms-that-matter) and [Article 003, The First Teachers](/blog/the-first-teachers)."
      },
      {
        "id": "tuc-074",
        "type": "text",
        "content": "I want a designer formed through this education to become someone who values the beauty of community life and care for the earth."
      },
      {
        "id": "tuc-075",
        "type": "text",
        "content": "*The village is not the subject of a field visit. It can be a teacher.*"
      },
      {
        "id": "tuc-076",
        "type": "heading",
        "content": "XI. Studio Brief: When the Machine Says No",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-077",
        "type": "text",
        "content": "**Proposed eight-week studio, Svadharma Design Programme.** A fictional household has received a notice that its eligibility for a public benefit is in question after a data mismatch. The challenge is to design a clear and humane process through which a person can understand the issue, obtain assistance and seek correction or review. The scenario is hypothetical, not a claim about a specific current scheme."
      },
      {
        "id": "tuc-078",
        "type": "text",
        "content": "**Weeks 1–2:** Study publicly available programme information, existing grievance mechanisms and accessibility requirements. Map the end-to-end service journey, consult suitable community-facing practitioners, and identify who might be missing from existing service metrics."
      },
      {
        "id": "tuc-079",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-08.webp",
        "metadata": {
          "alt": "Diagram: research (map exclusion), design (explain and assist), evaluate (test comprehension), review (correct and learn), then back to research",
          "caption": "The fictional studio sequence is a proposal, not an existing programme."
        }
      },
      {
        "id": "tuc-080",
        "type": "text",
        "content": "**Weeks 3–5:** Develop several possible notice and support concepts, in relevant languages and accessible formats. Distinguish pending verification, confirmed ineligibility and technical failure. Make clear which information is required, how to seek assistance and how the outcome may be reviewed, without providing legal advice."
      },
      {
        "id": "tuc-081",
        "type": "text",
        "content": "**Weeks 6–8:** Test fictional scenarios with consent, using non-sensitive synthetic records. Evaluate comprehension, ability to identify a next step, accessibility, time and effort, and perceived dignity. Present unresolved constraints and recommendations to a panel of design and domain reviewers."
      },
      {
        "id": "tuc-082",
        "type": "text",
        "content": "The deliverables are a service blueprint, a decision-notice prototype, a proposed evaluation and an ethical reflection. The work should be reviewed with policy specialists before any real implementation. The broader argument for reasoned decisions is developed in Article 029, Removed Without a Reason."
      },
      {
        "id": "tuc-083",
        "type": "heading",
        "content": "XII. Studio Brief: A Path That Does Not End",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-084",
        "type": "text",
        "content": "**Proposed six-week studio.** A hypothetical citizen is unable to complete an authentication-dependent service at a local counter. Students investigate how a responsible institution might support a person when a standard path fails, without weakening legitimate safeguards or requiring unnecessary disclosure."
      },
      {
        "id": "tuc-085",
        "type": "text",
        "content": "**Weeks 1–2:** Observe or simulate service journeys, review applicable public guidance and understand how users communicate uncertainty or ask for help. Seek approval and consent before fieldwork. Use synthetic data and do not collect biometrics, credentials or real welfare records."
      },
      {
        "id": "tuc-086",
        "type": "image",
        "content": "/blog/the-underserved-citizen/fig-09.webp",
        "metadata": {
          "alt": "Diagram: standard path (service attempt), failure recognised (clear explanation), assistance and review (approved recovery path)",
          "caption": "Conceptual teaching model; not operational authentication guidance."
        }
      },
      {
        "id": "tuc-087",
        "type": "text",
        "content": "**Weeks 3–4:** Co-design several accessible explanations and appropriate assistance concepts. Make an approved alternative or independent review understandable, rather than proposing a universal authentication bypass. Consult relevant institutional and technical specialists about what is actually permitted."
      },
      {
        "id": "tuc-088",
        "type": "text",
        "content": "**Weeks 5–6:** Evaluate whether participants understand the issue, the available next step and the limits of the prototype. Examine both the experience of the citizen and the workload of the person assisting them. Reflect on privacy, error recovery and unequal access to intermediaries."
      },
      {
        "id": "tuc-089",
        "type": "text",
        "content": "In these two studios, the design object is a public service and the student’s ethical formation is as important as the prototype. When we take the experience of the underserved citizen seriously, we begin to see design as a responsibility towards the conditions of human life. We can only fulfil that responsibility through the patient work of learning, listening and returning to the people for whom we design."
      },
      {
        "id": "tuc-090",
        "type": "text",
        "content": "*A public service is not complete when the screen works, but when the person can act.*"
      },
      {
        "id": "tuc-091",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuc-092",
        "type": "text",
        "content": "[1] Muralidharan, K., Niehaus, P. & Sukhtankar, S. (2025). Identity Verification Standards in Welfare Programs: Experimental Evidence from India. Review of Economics and Statistics, 107(2), 372–392. Working-paper abstract and published-version details. [nber.org](https://www.nber.org/papers/w26744)"
      },
      {
        "id": "tuc-093",
        "type": "text",
        "content": "[2] Scroll.in (16 October 2017). Report on Santoshi Kumari and the denial of foodgrains in Jharkhand. The report describes competing accounts of the cause of death. [scroll.in](https://scroll.in/article/854225/denied-food-because-she-did-not-have-aadhaar-linked-ration-card-jharkhand-girl-dies-of-starvation)"
      },
      {
        "id": "tuc-094",
        "type": "text",
        "content": "[3] Government of India. National Food Security Act, 2013, especially sections 14–16 (grievance redressal and State Food Commission). [prsindia.org](https://prsindia.org/files/bills_acts/acts_parliament/2013/national-food-security-act-2013.pdf)"
      },
      {
        "id": "tuc-095",
        "type": "text",
        "content": "[4] W3C Web Accessibility Initiative. Involving Users in Evaluating Web Accessibility. [w3.org](https://www.w3.org/WAI/test-evaluate/involving-users/)"
      },
      {
        "id": "tuc-096",
        "type": "text",
        "content": "[5] Robeyns, I. & Byskov, M. F. The Capability Approach. Stanford Encyclopedia of Philosophy. [plato.stanford.edu](https://plato.stanford.edu/entries/capability-approach/)"
      },
      {
        "id": "tuc-097",
        "type": "text",
        "content": "[6] Government Digital Service. Designing assisted digital support. GOV.UK Service Manual. [gov.uk](https://www.gov.uk/service-manual/helping-people-to-use-your-service/designing-assisted-digital)"
      },
      {
        "id": "tuc-098",
        "type": "text",
        "content": "[7] Ministry of Rural Development, Government of India. MGNREGA FAQs, chapter 13: transparency, accountability, social audit, vigilance and grievance redressal. [s3waas.gov.in](https://cdnbbsr.s3waas.gov.in/s3c3614206a443012045cfd75d2600af2d/uploads/2025/07/20250704789913422.pdf)"
      },
      {
        "id": "tuc-099",
        "type": "text",
        "content": "[8] Gandhi, M. K. Gandhi’s Talisman (1948); reproduced with attribution to Mahatma Gandhi: The Last Phase, vol. II, p. 65. [mkgandhi.org](https://www.mkgandhi.org/gquots1.php)"
      },
      {
        "id": "tuc-100",
        "type": "text",
        "content": "[9] Reserve Bank of India (8 March 2022). Launch of UPI123Pay for feature-phone users and DigiSaathi. [rbi.org.in](https://www.rbi.org.in/SCRIPTs/BS_PressReleaseDisplay.aspx?prid=53385)"
      },
      {
        "id": "tuc-101",
        "type": "text",
        "content": "[10] Center for Universal Design, North Carolina State University. Principles of Universal Design. [design.ncsu.edu](https://design.ncsu.edu/wp-content/uploads/2022/11/principles-of-universal-design.pdf)"
      },
      {
        "id": "tuc-102",
        "type": "heading",
        "content": "Research and authorship note",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuc-103",
        "type": "text",
        "content": "The forest monitoring and Kuteeram accounts are first-person recollections supplied by the author. Direct engagement with forest-edge residents was limited; no formal impact evaluation is claimed. The welfare case remains contested. The five duties and studio briefs are proposals. Illustrations are conceptual and AI-generated, not documentary depictions. Articles 009, 012, 013, 029 and 030, mentioned in the text, are not yet published on this site."
      }
    ]
  },
  {
    "id": "canon-004",
    "title": "Designing from Our Own Ground",
    "excerpt": "On whether India has a design imagination of its own: reading satyam, śivam, sundaram, ṛta, rasa and lokasaṅgraha as working design lenses, not as decoration.",
    "date": "December 20, 2026",
    "readTime": "20 min read",
    "tags": [
      "Indian Knowledge Systems",
      "Design Philosophy",
      "Design Education"
    ],
    "category": "DPI & Governance",
    "slug": "designing-from-our-own-ground",
    "image": "/blog/designing-from-our-own-ground/cover.jpg",
    "content": [
      {
        "id": "dog-001",
        "type": "text",
        "content": "*On whether India has a design imagination of its own*"
      },
      {
        "id": "dog-002",
        "type": "text",
        "content": "Article 004 in the Canon I series. Earlier: [The User Who Cannot Leave](/blog/the-user-who-cannot-leave) (001), [Training Designers for the Rooms That Matter](/blog/training-designers-for-the-rooms-that-matter) (002) and [The First Teachers](/blog/the-first-teachers) (003)."
      },
      {
        "id": "dog-003",
        "type": "heading",
        "content": "I. The Lamp-Tower",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-004",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-01.webp",
        "metadata": {
          "alt": "Illustration: a family sitting on the steps of an old Goan house beside a tulsi planter"
        }
      },
      {
        "id": "dog-005",
        "type": "text",
        "content": "My parents moved to town and sent me to an English-medium school. The village, however, never ceased to be a part of my life. The temples and festivals were a window into the world I had inherited: a world in which the meaning of my existence was, for me, still in plain sight."
      },
      {
        "id": "dog-006",
        "type": "text",
        "content": "At Shree Navadurga, our grāmadevī temple in Madkai, and Shree Mahalaxmi, our kuladevī temple in Bandora, I came to know the dīpa-stambha, the lamp-tower. On festival nights the ledges hold flames, rising towards the sky. The courtyard, the rhythms of ritual, the language of the people around me, the seasons returning, the inherited gestures of those who had gathered there before us — they belonged to one another."
      },
      {
        "id": "dog-007",
        "type": "text",
        "content": "The tower serves people, but not in the narrower sense of a product completing an individual's task. Its purpose is also collective and symbolic. It locates a human being within an order larger than themselves. I had experienced the value of that order long before I had the language of a designer."
      },
      {
        "id": "dog-008",
        "type": "text",
        "content": "Years later, after my education at NID and my years of designing interfaces, I began to see a difficulty. Some of the criteria through which I had learned to judge a screen could say little about what made that tower meaningful."
      },
      {
        "id": "dog-009",
        "type": "text",
        "content": "*The tower was not the problem. The lens was.*"
      },
      {
        "id": "dog-010",
        "type": "heading",
        "content": "II. The Honest Debt",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-011",
        "type": "text",
        "content": "The question of an Indian design imagination begins, for me, with an honest acknowledgement of what we have received. From the Bauhaus, Ulm, modern industrial design, and the subsequent development of user-centred research, we have inherited a discipline of clarity, experimentation, precision and judgement."
      },
      {
        "id": "dog-012",
        "type": "text",
        "content": "Dieter Rams' ten principles include aesthetic quality, honesty, usefulness, restraint and the intelligibility of an object. [1] His concern with simplicity is not a rejection of beauty. His work is a reminder that a design which confuses, exaggerates or manipulates makes a moral as well as a functional error."
      },
      {
        "id": "dog-013",
        "type": "text",
        "content": "I would teach that tradition with affection. In consequential public systems, clarity is a duty. Scientific inquiry, empirical research, systems thinking, digital accessibility, technical excellence and the patience of professional craftsmanship are resources no school should casually set aside. They are not the exclusive property of any civilisation."
      },
      {
        "id": "dog-014",
        "type": "text",
        "content": "What concerns me is not where a particular method came from. It is what happens when one set of assumptions becomes the only lens through which designers are taught to see. A tool developed for one purpose may be excellent without being sufficient for another."
      },
      {
        "id": "dog-015",
        "type": "text",
        "content": "**Clarity and discipline.** Keep the intelligibility, precision and visual restraint appropriate to the task.\n**Research and evidence.** Investigate lived realities, test assumptions and revise in response to findings.\n**Systems and craft.** Understand dependencies; execute with technical and material competence.\n**Accessibility.** Retain standards and test whether people can actually use the service."
      },
      {
        "id": "dog-016",
        "type": "text",
        "content": "The debt is real. So is the ground we stand on."
      },
      {
        "id": "dog-017",
        "type": "heading",
        "content": "III. The Amputation",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-018",
        "type": "text",
        "content": "The argument is not a verdict on an entire Western canon. Modernism contains many currents, including those deeply concerned with beauty, society and ecology. My criticism is of a narrower tendency in contemporary product culture: treating the individual consumer, market efficiency and frictionless engagement as though they exhausted the purposes of design."
      },
      {
        "id": "dog-019",
        "type": "text",
        "content": "Arturo Escobar's *Designs for the Pluriverse* (2018) asks how design helps bring worlds into being and how more autonomous, relational ways of designing might become possible. [2] It offers a useful interlocutor, not a ready-made Indian philosophy."
      },
      {
        "id": "dog-020",
        "type": "text",
        "content": "A standard makes some things visible and others less visible. If a team measures conversion, it learns about conversion. If it measures time on task, it learns about a particular dimension of usability. Neither measure tells it, by itself, whether the intervention is just, culturally intelligible, ecologically responsible or worth sustaining across generations."
      },
      {
        "id": "dog-021",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-02.webp",
        "metadata": {
          "alt": "Diagram: metric, what is measured; blind spot, what is omitted; context, what matters"
        }
      },
      {
        "id": "dog-022",
        "type": "text",
        "content": "This matters especially for the public systems I have written about in [Article 001](/blog/the-user-who-cannot-leave). The citizen is not simply a customer. Their relationship with a service is shaped by rights, responsibilities, institutions, language, family and dependence. Design needs a way to attend to that larger terrain without sacrificing the individual's dignity."
      },
      {
        "id": "dog-023",
        "type": "text",
        "content": "*A criterion is a lens, not the whole world.*"
      },
      {
        "id": "dog-024",
        "type": "heading",
        "content": "IV. Satyam, Śivam, Sundaram",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-025",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-03.webp",
        "metadata": {
          "alt": "Diagram: three distinct, inseparable criteria. Truth (satyam), welfare (śivam) and beauty (sundaram)"
        }
      },
      {
        "id": "dog-026",
        "type": "text",
        "content": "सत्यं शिवं सुन्दरम् — satyam, śivam, sundaram. Truth, welfare and beauty. I use this familiar philosophical triad as an integrated design criterion, not as a claim that all Indian philosophical schools have expressed one identical doctrine."
      },
      {
        "id": "dog-027",
        "type": "text",
        "content": "Ananda K. Coomaraswamy's writing on the theory of Indian and medieval European art offers an important starting point: the traditional artist's concern with the truth of a subject, rather than merely reproducing its appearance. [3] My own extension of this argument is that an intervention deserves to be judged across truth, welfare and beauty together."
      },
      {
        "id": "dog-028",
        "type": "text",
        "content": "A public form can look elegant and still conceal an important fact. A notice can be factually accurate and still humiliate the person who must read it. An object can be useful and yet diminish the experience of a place. Conversely, beauty can contribute to comprehension, dignity and attachment when it arises from the purpose and circumstances of the thing."
      },
      {
        "id": "dog-029",
        "type": "text",
        "content": "**01 Satyam — truth.** Is the information accurate, traceable and comprehensible? What might it conceal or misrepresent?\n**02 Śivam — welfare.** Who benefits, who bears the cost, and how does the design serve human and ecological wellbeing?\n**03 Sundaram — beauty.** Does form express the purpose with coherence, care and culturally intelligible richness?"
      },
      {
        "id": "dog-030",
        "type": "text",
        "content": "These are distinct questions, not interchangeable scores. A pleasing aesthetic cannot redeem deception or harm. The integrated criterion is more demanding precisely because each face must be examined."
      },
      {
        "id": "dog-031",
        "type": "heading",
        "content": "V. Ṛta, the Order Beneath",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-032",
        "type": "heading",
        "content": "ऋत ṛta / Rightness of relationship",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-033",
        "type": "text",
        "content": "The Ṛgveda invokes ṛta and satya together in hymn 10.190. In its Vedic setting ṛta concerns cosmic order and truth; it is not a manual of design composition. [4] I borrow from it a question: what larger order does this thing belong to, and does it sit rightly within it?"
      },
      {
        "id": "dog-034",
        "type": "text",
        "content": "A window is not good in isolation. It is good for this wall, this climate, this light, this household and the life which that room must hold. A button is not good because it is fashionable; it is good for this sequence, this moment of a task, the operator's understanding and the responsibilities of the institution."
      },
      {
        "id": "dog-035",
        "type": "text",
        "content": "Christopher Alexander's *The Timeless Way of Building* (1979) develops a different intellectual tradition concerned with the living quality of built environments and the patterns through which such places emerge. [5] The comparison is fruitful. It is not evidence that Alexander was describing precisely the same concept as the Ṛgveda."
      },
      {
        "id": "dog-036",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-04.webp",
        "metadata": {
          "alt": "Diagram: concentric circles showing the part (the element), the context (task and relationships) and the system (institution, ecology, time)"
        }
      },
      {
        "id": "dog-037",
        "type": "text",
        "content": "In the studio, map the larger systems before judging the parts: ecology, material, spatial use, institutional authority, workflow, language, time. Then test how each element answers to them. Ornament is not necessarily wrong; it must earn its place in the whole."
      },
      {
        "id": "dog-038",
        "type": "text",
        "content": "*What order does this belong to, and is it sitting rightly inside it?*"
      },
      {
        "id": "dog-039",
        "type": "heading",
        "content": "Reclaiming the great Indian time",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-040",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-05.webp",
        "metadata": {
          "alt": "Illustration: a designer painting a circular calendar showing lunar phases"
        }
      },
      {
        "id": "dog-041",
        "type": "text",
        "content": "*Conceptual illustration of circular time; not a reproduction of Parva Darshini.*"
      },
      {
        "id": "dog-042",
        "type": "text",
        "content": "Parva Darshini, my collaboration with Coolture Designs, gave me an opportunity to approach this question through a contemporary artefact. The project began with the circular imagination of the pañcāṅga: a way of making the rhythms of Indian time perceptible, rather than merely placing Indian motifs around a familiar calendar grid."
      },
      {
        "id": "dog-043",
        "type": "text",
        "content": "The calendar brings such concepts as pakṣa, vāra, tithi and nakṣatra into a visual relationship. Coolture describes Parva Darshini as a reimagining of the traditional almanac and credits my contribution to its visual language. [6][7]"
      },
      {
        "id": "dog-044",
        "type": "text",
        "content": "For me, the crucial design opportunity was temporal, not decorative. A linear calendar is valuable for scheduling. The circular representation invites attention to recurrent relationships: lunar phases, observances and lived cycles. The two views need not displace one another."
      },
      {
        "id": "dog-045",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-06.webp",
        "metadata": {
          "alt": "Diagram: from a linear sequence of days to a cycle of recurring relationships"
        }
      },
      {
        "id": "dog-046",
        "type": "text",
        "content": "The purpose was not to claim that every traditional calendar is circular, nor that one contemporary graphic can represent every Indian regional calendrical tradition. The challenge was to translate a particular cultural understanding into a form that contemporary people could explore. Accuracy, legibility, regional variation and appropriate source expertise remain essential."
      },
      {
        "id": "dog-047",
        "type": "text",
        "content": "This is what I mean by reclaiming the great Indian time: not rejecting a useful global convention, but recovering the freedom to imagine time through another grammar."
      },
      {
        "id": "dog-048",
        "type": "heading",
        "content": "VI. The Reframe of Experience",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-049",
        "type": "heading",
        "content": "रस rasa / The quality of experience",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-050",
        "type": "text",
        "content": "Contemporary product discourse often reduces experience to delight, engagement or the absence of friction. But experience can also be contemplative, solemn, reassuring, joyful or unsettling. A well-designed hospital, memorial or public notification may succeed without ever being delightful."
      },
      {
        "id": "dog-051",
        "type": "text",
        "content": "In Bharata's Nāṭyaśāstra, Chapter 6, rasa arises through the combination of vibhāva (determinants), anubhāva (expressive consequents) and vyabhicāribhāva (transitory states). [8] This is a theory of aesthetic experience in performance. I do not collapse it into a psychological law of interface design. It is a resource for asking how a designed encounter creates the conditions for feeling and meaning."
      },
      {
        "id": "dog-052",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-07.webp",
        "metadata": {
          "alt": "Diagram: conditions (situation and cues), encounter (interpretation), experience (test, do not assume)"
        }
      },
      {
        "id": "dog-053",
        "type": "text",
        "content": "Consider a citizen reading an important public decision. The aim may be composure and comprehension, not a momentary dopamine reward. Typography, sequence, language, pacing and the availability of assistance can shape that encounter. Test with the people concerned; feeling is not something a designer can prescribe or infer from a click."
      },
      {
        "id": "dog-054",
        "type": "text",
        "content": "Rasa also gives us an ethical question: is the experience honestly earned, or engineered to persuade people against their interests? The answer matters in public services, consumer products and AI-mediated communication alike."
      },
      {
        "id": "dog-055",
        "type": "heading",
        "content": "VII. The Reframe of Inclusion",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-056",
        "type": "heading",
        "content": "अधिकारभेद adhikāra-bheda / Attend to differing circumstances",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-057",
        "type": "text",
        "content": "I have watched teams treat accessibility as a checklist rather than a question about the actual person before them. A technically compliant interface can still be difficult for someone who lacks the language, the institutional knowledge or the support to complete a task."
      },
      {
        "id": "dog-058",
        "type": "text",
        "content": "Adhikāra-bheda, a term associated in Indian traditions with distinctions of eligibility or qualification, requires care. Its historical meanings cannot simply be equated with modern rights-based inclusion. I propose a contemporary adaptation: attend to differences in situation, experience and capability while preserving equal human dignity and entitlement."
      },
      {
        "id": "dog-059",
        "type": "text",
        "content": "**Language.** Offer language choice and clear explanation; do not assume English proficiency.\n**Literacy and confidence.** Provide appropriate assistance, comprehensible formats and ways to ask questions.\n**Disability.** Design with people with disabilities; meet relevant accessibility standards.\n**Access conditions.** Account for devices, connectivity, time, physical environment and institutional constraints."
      },
      {
        "id": "dog-060",
        "type": "text",
        "content": "None of these differences justifies giving a citizen fewer rights, inferior information or a lower standard of service. A farmer, a trained operator and a first-time visitor may need different ways of engaging with the same service; they must not be treated as people of different worth."
      },
      {
        "id": "dog-061",
        "type": "text",
        "content": "Accessibility standards such as WCAG provide testable criteria and are indispensable. [9] The further task is to investigate whether the service is genuinely accessible in practice."
      },
      {
        "id": "dog-062",
        "type": "text",
        "content": "*Equal dignity. Appropriate support. Real agency.*"
      },
      {
        "id": "dog-063",
        "type": "heading",
        "content": "VIII. The Reframe of the Public",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-064",
        "type": "heading",
        "content": "लोकसंग्रह lokasaṅgraha / Holding society together",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-065",
        "type": "text",
        "content": "In the Bhagavad Gītā, verses 3.20–25 connect action with lokasaṅgraha, the holding together or welfare of the world. [10] My application to design begins with a question: what does a particular intervention do to the fabric of society beyond the immediate transaction?"
      },
      {
        "id": "dog-066",
        "type": "text",
        "content": "The answer cannot be supplied by invoking the collective good in the abstract. In a public service, the collective includes those whom the system has historically overlooked. It includes the citizen entitled to a fair process, the frontline worker asked to carry it, and the institution responsible for its operation."
      },
      {
        "id": "dog-067",
        "type": "text",
        "content": "India's Unified Payments Interface, described by NPCI as an instant payment system, offers a contemporary domain of inquiry. [11] Its value cannot be assessed solely by the fluency of an individual's transaction. A consequential design investigation would also examine interoperability, accessibility, fraud protection, error recovery, grievance mechanisms, and the effects of uneven digital access. This is a proposed evaluation lens, not a claim that these outcomes have all been achieved."
      },
      {
        "id": "dog-068",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-08.webp",
        "metadata": {
          "alt": "Diagram: citizen, institution and frontline worker joined by collective welfare"
        }
      },
      {
        "id": "dog-069",
        "type": "text",
        "content": "The designer needs to understand institutional responsibility as well as individual need. The larger good must be pursued through safeguards, lawful authority, respectful participation and accountability, rather than by overriding the rights of particular people."
      },
      {
        "id": "dog-070",
        "type": "heading",
        "content": "Responsibility and one’s own calling",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-071",
        "type": "heading",
        "content": "धर्म dharma / Responsible action",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-072",
        "type": "text",
        "content": "Dharma has diverse meanings, including duty, moral order and right conduct. In the studio, ask what is owed to people and what obligations govern the work."
      },
      {
        "id": "dog-073",
        "type": "heading",
        "content": "स्वधर्म svadharma / Situated responsibility",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-074",
        "type": "text",
        "content": "Gītā 3.35 considers one's own duty. [12] My application is the discovery and exercise of one's capacities and responsibilities, not a prescription of hereditary occupation or social hierarchy."
      },
      {
        "id": "dog-075",
        "type": "text",
        "content": "These concepts belong in the formation of the designer as much as in the design of an artefact. A student should be able to articulate what a responsible course of action would require when the client, engineer, institution and affected people hold different priorities."
      },
      {
        "id": "dog-076",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-09.webp",
        "metadata": {
          "alt": "Diagram: capability, what can I do; obligation, what is owed; judgement, what should I do"
        }
      },
      {
        "id": "dog-077",
        "type": "text",
        "content": "The question is not simply what one is capable of designing, but what one is responsible for doing with that capability. This is part of what the proposed Svadharma Design Programme seeks to explore."
      },
      {
        "id": "dog-079",
        "type": "heading",
        "content": "Reciprocity and non-harm",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-080",
        "type": "heading",
        "content": "यज्ञ yajña / Reciprocal contribution",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-081",
        "type": "text",
        "content": "Yajña refers to sacrifice and offering in Indian traditions; Gītā 3.10–12 discusses reciprocal sustenance. [13] I draw a contemporary design analogy: what does an intervention return to the people, knowledge, labour and ecology that sustain it?"
      },
      {
        "id": "dog-082",
        "type": "heading",
        "content": "अहिंसा ahiṃsā / Non-harm",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "dog-083",
        "type": "text",
        "content": "Non-injury is a principle in several Indian traditions and is listed among the qualities in Gītā 16.2. [14] In design, anticipate, prevent and mitigate avoidable harms; do not confuse intention with demonstrated safety."
      },
      {
        "id": "dog-084",
        "type": "text",
        "content": "These two lenses sharpen the ethical ambition of technology. A system trained on human knowledge must consider the people whose labour or data enabled it. A rural design studio must not extract the time and experience of a community merely to improve a student portfolio."
      },
      {
        "id": "dog-085",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-10.webp",
        "metadata": {
          "alt": "Diagram: receive knowledge and care, design by assessing risks, return value and repair"
        }
      },
      {
        "id": "dog-086",
        "type": "text",
        "content": "Non-harm does not mean that every decision has zero risk. It means that risks must be examined, mitigated and made accountable, particularly when they fall on people who cannot refuse the system. Reciprocity does not mean demanding participation in return for access to a public right. It means that the designer and institution owe a responsible return."
      },
      {
        "id": "dog-087",
        "type": "heading",
        "content": "IX. Load-Bearing, Not Ornament",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-088",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-11.webp",
        "metadata": {
          "alt": "Illustration: young designers learning from a Lambani craftswoman about an embroidered textile"
        }
      },
      {
        "id": "dog-089",
        "type": "text",
        "content": "A frame that only flatters its own side is propaganda, not thought. So, against myself."
      },
      {
        "id": "dog-090",
        "type": "text",
        "content": "Much of what passes for vernacular architecture or Indian aesthetics today concerns itself with the appearance of culture: a regional arch, a carved screen, an embroidery pattern, a tiled roof. These may be beautiful. The difficulty arises when the life, habits, material knowledge and values that once gave them meaning have been removed, and the surface remains as a style or a trend."
      },
      {
        "id": "dog-091",
        "type": "text",
        "content": "A Goan courtyard is worth studying not merely as an image but as a place where shade, rain, movement, conversation and family life may come together. A Lambani textile is not a free library of motifs. It is the work of people with knowledge, judgement and authorship. Engage craftspeople on fair terms, seek permission and attribution, and learn how the object is made, used and understood."
      },
      {
        "id": "dog-092",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-12.webp",
        "metadata": {
          "alt": "Diagram: surface, borrow the motif; intelligence, study its purpose; method, test the principle"
        }
      },
      {
        "id": "dog-093",
        "type": "text",
        "content": "I would ask of every Indian-inspired design: if the surface treatment were removed, would the underlying decisions still reveal the proposed philosophy? If not, the philosophy is not yet load-bearing."
      },
      {
        "id": "dog-094",
        "type": "text",
        "content": "*The shift is from heritage as decoration to heritage as method.*"
      },
      {
        "id": "dog-095",
        "type": "heading",
        "content": "Correa and the ordering grid",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-096",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-13.webp",
        "metadata": {
          "alt": "Illustration: a red sandstone courtyard with a tree, in the manner of Jawahar Kala Kendra, Jaipur"
        }
      },
      {
        "id": "dog-097",
        "type": "text",
        "content": "*Case study · Jawahar Kala Kendra, Jaipur*"
      },
      {
        "id": "dog-098",
        "type": "text",
        "content": "Charles Correa's arts centre uses a Navagraha mandala as an ordering idea, with one square displaced in dialogue with Jaipur's historic plan. His foundation describes the project as combining a contemporary building with an older cosmological concept. [15] The important point is architectural: the conceptual grid helps organise the building and its experience, rather than merely supplying a decorative pattern."
      },
      {
        "id": "dog-099",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-14.webp",
        "metadata": {
          "alt": "Diagram: an ordering grid of nine squares with one displaced, leading to spatial organisation of circulation, courts and rooms"
        }
      },
      {
        "id": "dog-100",
        "type": "text",
        "content": "A mandala does not become a good building automatically. Correa's example is worth investigating through actual plans, use, circulation, materials, climate and the experience of visitors. This is a study of a specific architectural interpretation, not a claim that every traditional grid is optimal or that every room must have a cosmic designation."
      },
      {
        "id": "dog-101",
        "type": "heading",
        "content": "Aranya and the intelligence of habitation",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-102",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-15.webp",
        "metadata": {
          "alt": "Illustration: a lively lane of low-rise houses with children playing, in the manner of Aranya, Indore"
        }
      },
      {
        "id": "dog-103",
        "type": "text",
        "content": "*Case study · Aranya Low Cost Housing, Indore*"
      },
      {
        "id": "dog-104",
        "type": "text",
        "content": "Balkrishna Doshi, recipient of the 2018 Pritzker Architecture Prize, designed Aranya Low Cost Housing in Indore (1989). The prize's documentation describes more than 6,500 residences arranged through houses, courtyards and internal pathways. [16] The project is significant for its accommodation of different household circumstances and the possibility of transformation."
      },
      {
        "id": "dog-105",
        "type": "text",
        "content": "Doshi had absorbed international modernism, including experience with Le Corbusier, while developing an architectural vocabulary responsive to Indian contexts. His example suggests that intellectual independence need not mean intellectual isolation."
      },
      {
        "id": "dog-106",
        "type": "text",
        "content": "I read Aranya through the lenses of ṛta and lokasaṅgraha: a dwelling is not merely an isolated unit, but part of a larger fabric of movement, social life and change. This is my reading, not an attribution of Sanskrit terminology to Doshi."
      },
      {
        "id": "dog-107",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-16.webp",
        "metadata": {
          "alt": "Diagram: dwelling (adaptable space), cluster (shared pathways), settlement (services and life)"
        }
      },
      {
        "id": "dog-108",
        "type": "text",
        "content": "The design question for a student is how to enable people to live, adapt and build community over time, within the constraints of land, infrastructure, affordability and maintenance. Architectural acclaim alone is not a substitute for examining the actual lives of residents."
      },
      {
        "id": "dog-109",
        "type": "heading",
        "content": "Water, settlements and material intelligence",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-110",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-17.webp",
        "metadata": {
          "alt": "Illustration: the carved stepwell of Rani-ki-Vav with water at its base"
        }
      },
      {
        "id": "dog-111",
        "type": "text",
        "content": "At Rani-ki-Vav in Patan, Gujarat, the architecture of water storage and the artistic expression of the sanctity of water are not separable themes. UNESCO describes the eleventh-century stepwell as a functional structure and an inverted temple, with exceptional craftsmanship and seven levels of stairs. [17]"
      },
      {
        "id": "dog-112",
        "type": "text",
        "content": "These are not invitations to reproduce a stepwell as a resort feature. They invite us to study the relationships among water, technology, human activity, cultural meaning, and long-term care. The same approach can be brought to Goan domestic architecture, rural settlement patterns, traditional crafts, or contemporary industrial design."
      },
      {
        "id": "dog-113",
        "type": "text",
        "content": "**Study what exists.** Investigate the actual environmental, social, material and institutional conditions.\n**Learn from practitioners.** Participate where invited, listen carefully, recognise authorship and compensate expertise.\n**Extract a principle.** Identify a relationship or method that can be examined, rather than copying a form.\n**Test in the present.** Compare alternatives, evaluate contemporary needs and acknowledge limitations."
      },
      {
        "id": "dog-114",
        "type": "text",
        "content": "Inherited practices are not infallible. Some may no longer be appropriate; others may reveal intelligence that deserves to be adapted. The purpose of study is to learn to make that distinction."
      },
      {
        "id": "dog-115",
        "type": "heading",
        "content": "Designing consequential systems from our ground",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-116",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-18.webp",
        "metadata": {
          "alt": "Illustration: a design team reviewing a dashboard and a model of a village"
        }
      },
      {
        "id": "dog-117",
        "type": "text",
        "content": "In my professional work, the Indian design imagination must be tested against the unforgiving reality of public and institutional systems. A multilingual service, a decision-support tool or an AI-enabled workflow does not become Bharatiya because of its interface colours or names. It must be answerable to people, the institution, and the consequences of its operation."
      },
      {
        "id": "dog-118",
        "type": "text",
        "content": "**01 Truth and welfare.** Make information traceable and accurate; explain what is uncertain and how to correct errors.\n**02 Order.** Structure the workflow around actual institutional responsibilities, dependencies and operating conditions.\n**03 Experience.** Create appropriate conditions for attention, confidence and comprehension, not artificial engagement.\n**04 Inclusion.** Research varied languages, abilities, literacy and access; test standards and real service use.\n**05 Collective responsibility.** Evaluate effects on citizens, frontline staff and society over time."
      },
      {
        "id": "dog-119",
        "type": "text",
        "content": "For AI, ask whether it is needed in the first place. Compare it with simpler alternatives, evaluate reliability and potential harm, make the limits legible, and retain effective human review, redress and accountability. A model should not become an unchallengeable authority in a consequential decision."
      },
      {
        "id": "dog-120",
        "type": "heading",
        "content": "X. Keeping the Flame on the Ledge",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-121",
        "type": "text",
        "content": "There is no single visual style that defines a Bharatiya design imagination. India is a civilisation of many languages, regions, religious traditions, intellectual disputes, ecological settings and histories of exchange. Goa, in particular, has taught me the richness of confluence rather than purity."
      },
      {
        "id": "dog-122",
        "type": "text",
        "content": "The design school I envisage would teach from Indian philosophical and cultural ground while studying the world with genuine openness. It would teach Rams and the Bauhaus, alongside Indian aesthetics, architecture, craft, contemporary technology and traditions of ethical inquiry. It would encourage students to question every source, including the teacher and the inherited tradition."
      },
      {
        "id": "dog-123",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-19.webp",
        "metadata": {
          "alt": "Diagram: study traditions and the world, immerse in real environments, make and test with evidence and ethics"
        }
      },
      {
        "id": "dog-124",
        "type": "text",
        "content": "I see Dharmic Futures, the proposed Svadharma Design Programme and the Dharmic Design Pocketbook as complementary expressions of this larger inquiry. Kuteeram offers a possible place for experiential investigation of land, material culture, rural life and public needs. The article stands independently of these initiatives: its proposed framework is open to critical examination by any designer or school."
      },
      {
        "id": "dog-125",
        "type": "text",
        "content": "Intellectual independence is not achieved by substituting one unexamined canon for another. It is achieved by learning to choose, test, create and question from a ground that we understand."
      },
      {
        "id": "dog-126",
        "type": "heading",
        "content": "The school as an operating philosophy",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-127",
        "type": "text",
        "content": "What would it mean to teach the framework, rather than simply give it a place in a syllabus?"
      },
      {
        "id": "dog-128",
        "type": "text",
        "content": "**01 Foundations.** Study Indian philosophy and aesthetics alongside comparative international design history.\n**02 Field immersion.** Learn from communities, local institutions, ecological settings and craftspeople through authorised, reciprocal engagement.\n**03 Reflective studio.** Translate the concepts into actual briefs; compare interpretations and test alternatives.\n**04 Multidisciplinary inquiry.** Work with scholars, engineers, practitioners, public institutions and material knowledge holders.\n**05 Assessment.** Judge quality of reasoning, truthfulness, contextual fit, craft, ethical responsibility and evidence of consequences.\n**06 Continuing contribution.** Build open intellectual exchange, document learning, credit contributors and improve curricula across generations."
      },
      {
        "id": "dog-129",
        "type": "text",
        "content": "Every student should learn to distinguish a philosophical interpretation from a historical fact; a hypothesis from an observation; a testable outcome from a promise. No student should be asked to accept a theological belief in order to belong to the school. A religiously and culturally plural society requires equal dignity and intellectual freedom."
      },
      {
        "id": "dog-130",
        "type": "text",
        "content": "This is not the quest for an exclusively Indian vocabulary. It is the development of a rigorous and contemporary discourse that can speak internationally, including about future technologies and the responsibilities they bring."
      },
      {
        "id": "dog-131",
        "type": "heading",
        "content": "The gift to the next generations",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-132",
        "type": "text",
        "content": "I want a place where people can live and grow into the fullest of their human possibilities. A place that nourishes a society capable of seeing divinity in everything — not as a belief imposed upon another person, but as my own conviction that the world deserves reverence, attention and care."
      },
      {
        "id": "dog-133",
        "type": "text",
        "content": "The question for a design school is whether it can turn that disposition into an everyday intellectual and professional practice. Whether it can teach students to recognise the dignity of the ordinary, the knowledge within inherited things, the limits of their own expertise and the responsibilities they carry towards people they may never meet."
      },
      {
        "id": "dog-134",
        "type": "text",
        "content": "The lamp-tower of my childhood is not a template for the next interface. It is the memory of a relationship: with a place, a people, a history and a meaning that outlasts the immediate task. It reminds me that what we make is also what we pass on."
      },
      {
        "id": "dog-135",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-20.webp",
        "metadata": {
          "alt": "Diagram: three lamps passing a flame, from knowledge received to practice renewed to a gift to the future"
        }
      },
      {
        "id": "dog-136",
        "type": "text",
        "content": "*A civilisation does not pass on its way of seeing automatically.*"
      },
      {
        "id": "dog-137",
        "type": "text",
        "content": "A design school is one of the few places where that choosing can be taught. I would consider it the work of a life to teach it there."
      },
      {
        "id": "dog-138",
        "type": "text",
        "content": "So read the old texts as design briefs, not as museum labels. Test them in the studio. Keep what holds weight. And keep the lamp on the ledge, lit for whoever walks the path next."
      },
      {
        "id": "dog-139",
        "type": "heading",
        "content": "The Brief — A Judgment in the Litigant's Own Language",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-140",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-21.webp",
        "metadata": {
          "alt": "Illustration: a young woman explaining a document to an elderly man at a table"
        }
      },
      {
        "id": "dog-141",
        "type": "text",
        "content": "*Gujarat · eight-week public-interest studio*"
      },
      {
        "id": "dog-142",
        "type": "text",
        "content": "The original question is deceptively simple. Imagine a litigant in a land dispute who cannot easily understand the legal language of the document affecting their life. How might they comprehend what the court decided, what the decision means, and where to seek authoritative advice?"
      },
      {
        "id": "dog-143",
        "type": "text",
        "content": "The High Court of Gujarat hosts Gujarati translations of selected Supreme Court orders and judgments together with originals in English. The published translations include a disclaimer that distinguishes their informational purpose from the authentic English version for official purposes. [18][19] Article 348 of the Constitution sets out language rules for the Supreme Court and High Courts, subject to its qualifications. [20] This studio must begin by studying the actual applicable court arrangements with qualified legal professionals, not by assuming the same rule applies to every court or document."
      },
      {
        "id": "dog-144",
        "type": "text",
        "content": "The proposed deliverable is a plain-language Gujarati informational companion, in print and accessible digital formats, with a prominent authority notice, traceable source passages, and routes to legal aid. It must not substitute for the judgment, interpret a person's case as legal advice, or invent deadlines and next steps."
      },
      {
        "id": "dog-145",
        "type": "heading",
        "content": "Apply the five philosophical lenses",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-146",
        "type": "text",
        "content": "**01 Satyam, śivam, sundaram.** Preserve the meaning of the decision, support the citizen's dignity and make the summary clear and well composed.\n**02 Ṛta.** Fit the summary into the existing court, translation and legal-aid workflow; make the authoritative source identifiable.\n**03 Rasa.** Communicate calmly and without false reassurance; do not exploit fear, distress or uncertainty.\n**04 Adhikāra-bheda.** Provide language- and literacy-sensitive formats, accessible reading and appropriate human assistance without unequal rights.\n**05 Lokasaṅgraha.** Strengthen trust, equitable access and institutional accountability, not merely faster completion."
      },
      {
        "id": "dog-147",
        "type": "image",
        "content": "/blog/designing-from-our-own-ground/fig-22.webp",
        "metadata": {
          "alt": "Diagram: judgment (authoritative text), companion (reviewed explanation), citizen (comprehend and seek help)"
        }
      },
      {
        "id": "dog-148",
        "type": "text",
        "content": "Potential partners to approach: the High Court's relevant translation and technology teams, Gujarat State Legal Services Authority, Gujarat National Law University and willing legal-aid clinics. These are prospective collaborators, not confirmed participants."
      },
      {
        "id": "dog-149",
        "type": "heading",
        "content": "Eight weeks to investigate, prototype and test",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "dog-150",
        "type": "text",
        "content": "**Weeks 1–2: Understand.** Examine publicly available judgments and official translations with legal experts. Map questions litigants need answered, language differences and the boundary between information and advice.\n**Weeks 3–5: Make.** Co-design a paper-first companion and accessible digital version. Link each substantive statement to a source passage, mark uncertainty and legal review status, and include appropriate assistance routes.\n**Weeks 6–8: Test and refine.** Use fictional or appropriately anonymised scenarios with consenting participants. Have qualified lawyers independently check fidelity. Test comprehension, ability to locate the authoritative source, recognition of the disclaimer and whether help can be found."
      },
      {
        "id": "dog-151",
        "type": "text",
        "content": "Do not recruit people under pressure from a real case without suitable approval and safeguards; do not request confidential case records or represent a prototype as endorsed by a court. Ensure informed consent, linguistic support and the right to withdraw. Any future deployment requires the relevant institutional and legal review."
      },
      {
        "id": "dog-152",
        "type": "text",
        "content": "**Evidence.** Annotated source comparison, translation and legal review log, accessibility testing, comprehension findings and revised design.\n**Unverified claims.** Do not claim improved access to justice, changes in real case outcomes or reduced litigation time without appropriately authorised evaluation."
      },
      {
        "id": "dog-153",
        "type": "text",
        "content": "If you want to keep that flame on the ledge, in a studio or a product or a school, I would be glad to know you. Write to me at [vibhav.ux8@gmail.com](mailto:vibhav.ux8@gmail.com)."
      },
      {
        "id": "dog-154",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "dog-155",
        "type": "text",
        "content": "[1] Vitsœ. Dieter Rams: Ten Principles for Good Design. [vitsoe.com](https://www.vitsoe.com/about/good-design)"
      },
      {
        "id": "dog-156",
        "type": "text",
        "content": "[2] Escobar, Arturo. *Designs for the Pluriverse* (Duke University Press, 2018). [dukeupress.edu](https://www.dukeupress.edu/designs-for-the-pluriverse)"
      },
      {
        "id": "dog-157",
        "type": "text",
        "content": "[3] Coomaraswamy, Ananda K. *The Transformation of Nature in Art*. Indira Gandhi National Centre for the Arts, overview. [ignca.gov.in](https://ignca.gov.in/divisionss/kalakosa/kalasamalocana/the-transformation-of-nature-in-art/)"
      },
      {
        "id": "dog-158",
        "type": "text",
        "content": "[4] *Ṛgveda* 10.190.1. Sanskrit text and Ralph T. H. Griffith translation (1896). [vedicsamhita.in](https://www.vedicsamhita.in/vedas/rigveda/10/190?lang=en)"
      },
      {
        "id": "dog-159",
        "type": "text",
        "content": "[5] Alexander, Christopher. *The Timeless Way of Building* (Oxford University Press, 1979). [harvard.com](https://www.harvard.com/book/9780195024029)"
      },
      {
        "id": "dog-160",
        "type": "text",
        "content": "[6] Coolture Designs. Parva Darshini (product overview). [coolturedesigns.com](https://www.coolturedesigns.com/products/parva-darshini)"
      },
      {
        "id": "dog-161",
        "type": "text",
        "content": "[7] Coolture Designs. Our Story (collaborator credits). [coolturedesigns.com](https://www.coolturedesigns.com/pages/our-story)"
      },
      {
        "id": "dog-162",
        "type": "text",
        "content": "[8] INFLIBNET e-PG Pathshala. The Rasa Theory of Bharata (*Nāṭyaśāstra*, Chapter 6). [ebooks.inflibnet.ac.in](https://ebooks.inflibnet.ac.in/icp04/chapter/the-rasa-theory-of-bharata/)"
      },
      {
        "id": "dog-163",
        "type": "text",
        "content": "[9] W3C Web Accessibility Initiative. WCAG 2 Overview. [w3.org](https://www.w3.org/WAI/standards-guidelines/wcag/)"
      },
      {
        "id": "dog-164",
        "type": "text",
        "content": "[10] *Bhagavad Gītā* 3.20–25. Heritage IIT Kanpur, section on lokasaṅgraha. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/SBG/section/764/read)"
      },
      {
        "id": "dog-165",
        "type": "text",
        "content": "[11] National Payments Corporation of India. UPI overview and FAQs. [npci.org.in](https://www.npci.org.in/what-we-do/upi/faqs)"
      },
      {
        "id": "dog-166",
        "type": "text",
        "content": "[12] *Bhagavad Gītā* 3.35. Heritage IIT Kanpur. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/SBG/3.35/read)"
      },
      {
        "id": "dog-167",
        "type": "text",
        "content": "[13] *Bhagavad Gītā* 3.10–12. Heritage IIT Kanpur, Chapter 3. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/SBG/3.10)"
      },
      {
        "id": "dog-168",
        "type": "text",
        "content": "[14] *Bhagavad Gītā* 16.2. Heritage IIT Kanpur. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/SBG/16.2/read)"
      },
      {
        "id": "dog-169",
        "type": "text",
        "content": "[15] Charles Correa Foundation. Jawahar Kala Kendra. [charlescorreafoundation.org](https://charlescorreafoundation.org/2022/02/23/jawahar-kala-kendra/)"
      },
      {
        "id": "dog-170",
        "type": "text",
        "content": "[16] The Pritzker Architecture Prize. Balkrishna Doshi, 2018 laureate and project overview. [pritzkerprize.com](https://www.pritzkerprize.com/laureates/balkrishna-doshi)"
      },
      {
        "id": "dog-171",
        "type": "text",
        "content": "[17] UNESCO World Heritage Centre. Rani-ki-Vav (the Queen’s Stepwell), Patan, Gujarat. [whc.unesco.org](https://whc.unesco.org/en/list/922/)"
      },
      {
        "id": "dog-172",
        "type": "text",
        "content": "[18] High Court of Gujarat. Supreme Court orders/judgments in Gujarati. [gujarathighcourt.nic.in](https://gujarathighcourt.nic.in/scgujaratijudgments)"
      },
      {
        "id": "dog-173",
        "type": "text",
        "content": "[19] High Court of Gujarat. Example of translated judgment and disclaimer. [gujarathighcourt.nic.in](https://gujarathighcourt.nic.in/hccms/sites/default/files/scgujaratijudgments/guj/SC_CA_1090_of_1963_translated_Gujarati%20(1).pdf)"
      },
      {
        "id": "dog-174",
        "type": "text",
        "content": "[20] Constitution of India, Article 348, India Code. [indiacode.nic.in](https://www.indiacode.nic.in/bitstream/123456789/16124/1/the_constitution_of_india.pdf)"
      },
      {
        "id": "dog-175",
        "type": "text",
        "content": "*Personal recollections and professional case: the author’s account of Madkai, Bandora and the Parva Darshini collaboration. The nine-lens design framework, proposed schools and teaching studio are contemporary interpretations or proposals. Illustrations and schematic diagrams are conceptual, not documentary depictions, actual product reproductions, architectural drawings, or clinical/legal instructions.*"
      }
    ]
  },
  {
    "id": "canon-003",
    "title": "The First Teachers",
    "excerpt": "On who should build a design school: why practitioners belong at the first tables of a new school, alongside scholarship, and what the school owes the teachers it appoints.",
    "date": "December 20, 2026",
    "readTime": "17 min read",
    "tags": [
      "Design Education",
      "Leadership",
      "Indian Knowledge Systems"
    ],
    "category": "DPI & Governance",
    "slug": "the-first-teachers",
    "image": "/blog/the-first-teachers/cover.jpg",
    "content": [
      {
        "id": "tft-001",
        "type": "text",
        "content": "*On who should build a design school*"
      },
      {
        "id": "tft-002",
        "type": "text",
        "content": "Article 003 in the Canon I series, after [The User Who Cannot Leave](/blog/the-user-who-cannot-leave) (Article 001) and [Training Designers for the Rooms That Matter](/blog/training-designers-for-the-rooms-that-matter) (Article 002)."
      },
      {
        "id": "tft-003",
        "type": "heading",
        "content": "I. The Table",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-004",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-01.webp",
        "metadata": {
          "alt": "Illustration: a teacher and a student discussing a paper model at a table in a campus courtyard"
        }
      },
      {
        "id": "tft-005",
        "type": "text",
        "content": "Some years after leaving the National Institute of Design, I began to understand what one of my most important teachers had given me."
      },
      {
        "id": "tft-006",
        "type": "text",
        "content": "At NID, Shri Jignesh Khakhar, who led the New Media Design programme, gave me something that a carefully prescribed curriculum could never have given me in quite the same way: the freedom to discover what I was actually interested in. His patience was extraordinary. Under that freedom, my interests travelled across disciplines, towards an understanding of India as a nation and towards a civilisational grounding that I arrived at on my own terms. He did not have to prescribe that destination. He had to create the conditions in which I could discover it. [1]"
      },
      {
        "id": "tft-007",
        "type": "text",
        "content": "Making, working with materials, encountering real environments and questioning the boundaries of a discipline were part of that education. What I carry from NID is not only a repertoire of methods. It is a disposition towards the world."
      },
      {
        "id": "tft-008",
        "type": "text",
        "content": "*Lecture informs. Table forms.*"
      },
      {
        "id": "tft-009",
        "type": "heading",
        "content": "When the table moved into industry",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-010",
        "type": "text",
        "content": "Years later, at Pinaca Technologies, I found myself on the other side of that table. Leading the central design team under the CTO, I was responsible for forming four junior UI/UX designers and two interns for a domain that none of them could learn simply by becoming more proficient in Figma. Much of our work concerned law-enforcement agencies and high-stakes institutional environments."
      },
      {
        "id": "tft-011",
        "type": "text",
        "content": "The challenge was not merely to make them better interface designers. It was to help them understand what kind of questions the domain demanded, why a design decision might matter to someone they would never meet, and why their responsibility extended beyond the screen."
      },
      {
        "id": "tft-012",
        "type": "text",
        "content": "Access to actual users and operational environments was often extremely difficult. We had to find ways of simulating the pressures under which our proposed systems might be used. Neither the simulation nor the screen was the real room. What mattered was the attempt to make the distance between them visible, to teach the young designer to ask better questions and to recognise what we could not yet know."
      },
      {
        "id": "tft-013",
        "type": "text",
        "content": "**Design craft.** Make the work clear, consistent, accessible and technically feasible.\n**Domain understanding.** Ask who uses the system, under what pressures, with what authority and what information.\n**Judgement.** Explain the decision, its assumptions, its trade-offs and who might bear the consequences."
      },
      {
        "id": "tft-014",
        "type": "text",
        "content": "In retrospect, the teaching was already happening. The table was simply in a different building."
      },
      {
        "id": "tft-015",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-02.webp",
        "metadata": {
          "alt": "Diagram: two experiences, one educational purpose. NID gave freedom to explore and inquire; Pinaca Technologies gave guidance within consequential practice; both lead to independent, accountable judgement"
        }
      },
      {
        "id": "tft-016",
        "type": "heading",
        "content": "II. A Capacity to Be Formed",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-017",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-03.webp",
        "metadata": {
          "alt": "Illustration: hands folding white paper models on a table"
        }
      },
      {
        "id": "tft-018",
        "type": "text",
        "content": "Who should build a design school? I want to begin with the strongest case for the credentialed academic. A discipline needs scholars who hold its history and theory, develop new knowledge, and do the sustained research that the pressures of professional practice can make difficult. A doctorate, at its best, represents years of disciplined inquiry. A design school with no scholarly mind would impoverish itself."
      },
      {
        "id": "tft-019",
        "type": "text",
        "content": "But a founding school has an additional task. It must form a capacity for judgement, not simply transmit a body of knowledge. Michael Polanyi described the tacit dimension of knowing in the observation that “we can know more than we can tell.” [2] A craftsperson's sensitivity to material, a teacher's response to a student's uncertainty, and an experienced designer's recognition of a fragile workflow cannot be fully captured in a written rule."
      },
      {
        "id": "tft-020",
        "type": "text",
        "content": "Richard Sennett's *The Craftsman* extends the argument through the relationship between skilled work and ethical conduct. [3] Making is one way in which thought becomes accountable to the world. The challenge for a teacher is to make as much of the reasoning as possible visible, while creating opportunities for the learner to develop the judgement that explanation alone cannot produce."
      },
      {
        "id": "tft-021",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-04.webp",
        "metadata": {
          "alt": "Diagram: tacit knowledge as a distinction, not a measurable proportion. Explicit knowledge covers methods, descriptions and principles; tacit dimensions of expertise cover sensitivity, interpretation and situated judgement"
        }
      },
      {
        "id": "tft-022",
        "type": "heading",
        "content": "The three turns of learning",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-023",
        "type": "text",
        "content": "The Indian tradition offers another way of approaching this question. In the Bṛhadāraṇyaka Upaniṣad (2.4.5), the injunction to hear, reflect upon and contemplate the Self belongs to a philosophical inquiry into knowledge of the Self. [4] In Vedānta the related terms śravaṇa, manana and nididhyāsana describe modes of assimilation. I borrow them as an analogy for design education, not as a claim that the text prescribed a design methodology."
      },
      {
        "id": "tft-024",
        "type": "heading",
        "content": "श्रवण śravaṇa / Listening",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tft-025",
        "type": "text",
        "content": "Attend to a teacher, a material, an institution and the person whose life the design affects. Resist prematurely imposing an answer."
      },
      {
        "id": "tft-026",
        "type": "heading",
        "content": "मनन manana / Reflection",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tft-027",
        "type": "text",
        "content": "Examine what has been heard. Question assumptions, compare evidence, argue with the idea and arrive at a reasoned understanding."
      },
      {
        "id": "tft-028",
        "type": "heading",
        "content": "निदिध्यासन nididhyāsana / Contemplative assimilation",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tft-029",
        "type": "text",
        "content": "In its original philosophical setting, sustained contemplation. In the studio analogy, return repeatedly to practice and reflection until understanding informs judgement."
      },
      {
        "id": "tft-030",
        "type": "text",
        "content": "A lecture can provoke reflection; a book can alter a person's way of seeing. Neither is confined to a single stage. The studio, however, offers the particular possibility of making an understanding answerable to a material, a situation, another person's criticism and the consequences of one's choices."
      },
      {
        "id": "tft-031",
        "type": "text",
        "content": "*The deepest knowing cannot simply be delivered. It must be cultivated.*"
      },
      {
        "id": "tft-032",
        "type": "heading",
        "content": "The teacher as a way of being",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-033",
        "type": "text",
        "content": "The guru–śiṣya relationship, familiar in many Indian traditions of learning including classical music, offers an image of sustained proximity and correction. It has taken diverse historical forms, not all of them equitable. The Sangeet Natak Akademi describes the sustained teacher–student relationship as a significant mode of musical transmission. [5] What is worth carrying into a modern design institution is the depth of attention and continuity of mentorship, without reproducing exclusion, unquestionable authority or dependence."
      },
      {
        "id": "tft-034",
        "type": "heading",
        "content": "गुरु–शिष्य परम्परा guru–śiṣya paramparā / Learning in relationship",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tft-035",
        "type": "text",
        "content": "A teacher makes reasoning visible through example, dialogue and repeated critique. A student is entitled to question the teacher."
      },
      {
        "id": "tft-036",
        "type": "heading",
        "content": "स्वाध्याय svādhyāya / Continuing study",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tft-037",
        "type": "text",
        "content": "The Taittirīya Upaniṣad enjoins continued study and teaching (1.11). [6] The contemporary educator must remain a learner, renewing professional and intellectual understanding."
      },
      {
        "id": "tft-038",
        "type": "heading",
        "content": "आचार्य ācārya / The responsible teacher",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tft-039",
        "type": "text",
        "content": "The preceptor in that passage instructs the pupil in truthfulness and right conduct. [6] The design educator's example, fairness and intellectual integrity matter alongside technical knowledge."
      },
      {
        "id": "tft-040",
        "type": "text",
        "content": "I would place these ideas in dialogue with international educational philosophy and evidence about learning, rather than treating either tradition as sufficient by itself. Civilisational grounding does not require intellectual closure. The purpose of a teacher is not to reproduce the teacher in the pupil. It is to help another human being develop the capacity to think independently."
      },
      {
        "id": "tft-041",
        "type": "heading",
        "content": "III. How the Great Schools Were Built",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-042",
        "type": "text",
        "content": "Look at three influential institutions, not as legends to be imitated but as experiments from which to learn."
      },
      {
        "id": "tft-043",
        "type": "text",
        "content": "**01 Bauhaus, 1919.** Walter Gropius led a school that brought artistic and craft instruction together. Early workshops paired form masters and craft masters. Josef Albers later used paper studies to teach construction and material understanding through making. [7][8]\n**02 HfG Ulm, 1953.** Inge Scholl, Otl Aicher and Max Bill helped establish a school with civic and professional ambitions. Its debates subsequently integrated scientific and theoretical approaches with industrial design practice. [9]\n**03 NID, 1961.** Charles and Ray Eames presented *The India Report* in April 1958. The Government of India, with the Ford Foundation and the Sarabhai family, established the institute in Ahmedabad in September 1961. Gira and Gautam Sarabhai were central to its early development. [10]"
      },
      {
        "id": "tft-044",
        "type": "text",
        "content": "NID's own history identifies learning by doing and the relationship between tradition and modernity as foundational. Ulm, particularly, resists the easy story that theory arrived only after practitioners had succeeded. Its arguments about science and design were part of what made it influential."
      },
      {
        "id": "tft-045",
        "type": "text",
        "content": "Nor can we infer that practitioner-led schools invariably succeed from the examples that survived or became celebrated. The institutional lesson is narrower: bring people who know the work into the founding conversation, alongside people who can subject that work to rigorous inquiry. Let the studio be where those capacities meet."
      },
      {
        "id": "tft-046",
        "type": "text",
        "content": "*Practitioners in leadership. Scholarship alongside. The studio as common ground.*"
      },
      {
        "id": "tft-047",
        "type": "heading",
        "content": "IV. The Rigour of Consequence",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-048",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-05.webp",
        "metadata": {
          "alt": "Illustration: a team of young designers and a mentor studying screens in an operations room"
        }
      },
      {
        "id": "tft-049",
        "type": "text",
        "content": "There is a rigour that comes from making a thing answerable to the conditions in which it must work. In consequential design, clarity is not a style. It is a duty. A flow can be elegant on a screen and fragile in an institution. A design system can make components consistent without making a person's task intelligible."
      },
      {
        "id": "tft-050",
        "type": "text",
        "content": "In the law-enforcement contexts in which I worked, direct access to the real environment was often nearly impossible. Simulation became one way to investigate questions about the user experience before we could obtain closer evidence. I wanted my team to learn to consider the pressure of an operational task, interrupted attention, incomplete information, the need to recover from error and the implications of a design decision."
      },
      {
        "id": "tft-051",
        "type": "text",
        "content": "The limitation is as important as the exercise. A room we construct to resemble another room is not the room itself. A simulation can reveal a failure in our assumptions or a difficulty in a prototype under test conditions. It cannot establish how an actual operator behaves, or prove that a system will be safe, without appropriate real-world evaluation."
      },
      {
        "id": "tft-052",
        "type": "text",
        "content": "That distinction is itself a lesson in consequential design. It teaches intellectual honesty."
      },
      {
        "id": "tft-053",
        "type": "heading",
        "content": "Questions come from consequence",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-054",
        "type": "text",
        "content": "The practitioner carries questions that have been shaped by encountering the world. The scholar carries questions shaped by theory, historical inquiry and research. Neither has a monopoly on difficult questions. A good school deliberately widens the range of questions a student learns to ask."
      },
      {
        "id": "tft-055",
        "type": "text",
        "content": "**01 Identify the context.** Establish the task, mandate and evidence available.\n**02 Expose assumptions.** Ask what is uncertain, missing or inferred.\n**03 Simulate safely.** Use invented or approved scenarios; observe the prototype.\n**04 Validate responsibly.** Seek authorised expert and user evidence; revise claims."
      },
      {
        "id": "tft-056",
        "type": "text",
        "content": "A founding school should establish this discipline early: use the strongest legitimate evidence available, make gaps explicit, and refuse to confuse a beautiful demonstration with implementation. This is especially important where institutional access is restricted. No student should be encouraged to acquire sensitive information or circumvent permissions in the name of research."
      },
      {
        "id": "tft-057",
        "type": "text",
        "content": "The designer who has spent years in a specialised domain can bring relevant questions to the table. The scholarly teacher can challenge whether the practitioner's lessons generalise, and help the student develop a reliable way to investigate them."
      },
      {
        "id": "tft-058",
        "type": "text",
        "content": "*The value of experience lies not in the authority it confers, but in the questions it makes possible.*"
      },
      {
        "id": "tft-059",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-06.webp",
        "metadata": {
          "alt": "Diagram: match the claim to the evidence. A hypothesis is a plausible concern that requires investigation; a simulation shows prototype behaviour under test conditions; field evidence comes from authorised observation. Real-world outcomes still require appropriate implementation and evaluation"
        }
      },
      {
        "id": "tft-060",
        "type": "heading",
        "content": "V. The Temperature of a Room",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-061",
        "type": "text",
        "content": "The first faculty of a new design school are not simply filling posts. They are setting a temperature. The first cohort absorbs what the teachers actually value: what gets praised at critique, what gets questioned, whether curiosity survives disagreement, and whether the student is treated as a person capable of independent thought."
      },
      {
        "id": "tft-062",
        "type": "text",
        "content": "Founding defaults can become institutional habits. Whether a school rewards only polished portfolios, whether students leave campus to encounter the society they design for, and whether a practitioner continues learning after appointment are choices whose effects can compound. They are not inevitable: schools can change, but it is worth building the conditions for change into their founding culture."
      },
      {
        "id": "tft-063",
        "type": "text",
        "content": "The shortcomings I worry about are recognisable: faculty removed from contemporary practice and technology, too little contact with consequential institutions, and a shortage of patient mentorship. Credentials and placements can become proxies for an education that should also form the intellect and the conscience. I would establish seven commitments before the first batch arrives."
      },
      {
        "id": "tft-064",
        "type": "text",
        "content": "**Critique as dialogue.** Discuss reasoning and evidence, not taste alone. Protect the student's right to disagree.\n**Field immersion.** Make authorised engagement with society and institutions a core methodology.\n**Interdisciplinary practice.** Invite the humanities, engineering, science, craft and public administration into the studio.\n**Ethics and intellectual integrity.** Protect dignity and confidentiality; recognise uncertainty and responsibility.\n**Experiment and revision.** Reward thoughtful attempts and learning from failure, without normalising preventable harm.\n**Sustained mentorship.** Create continuity of relationships and gradual responsibility.\n**Institutional partnerships.** Form durable, reciprocal relationships with public institutions and communities."
      },
      {
        "id": "tft-065",
        "type": "heading",
        "content": "Who should sit at the first tables?",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-066",
        "type": "text",
        "content": "I would place experienced practitioners in founding leadership, not as a substitute for scholarship but to ensure that the institution is connected to the work for which it is preparing people. The faculty should be assembled as an ecology of capabilities rather than a hierarchy of credentials."
      },
      {
        "id": "tft-067",
        "type": "text",
        "content": "**01 Practitioner-leaders.** Shape studios, critique practice and institutional relationships; remain responsible for pedagogy.\n**02 Scholars and researchers.** Ground inquiry in evidence, history, theory and methods; challenge both students and practitioners as equal intellectual partners.\n**03 Practitioner–researchers.** Bridge investigation, publication, experimentation and implementation.\n**04 Visiting domain specialists.** Bring current disciplinary and institutional knowledge into bounded studios; partner with permanent faculty.\n**05 Master craftspersons and traditional knowledge holders.** Teach through material, process and lived expertise; receive fair credit and pay.\n**06 Public-sector and institutional professionals.** Explain real mandates, constraints, responsibilities and public consequences; enable properly authorised learning."
      },
      {
        "id": "tft-068",
        "type": "text",
        "content": "A founding teacher may belong to more than one of these categories. Indeed, accomplished teachers often do. Shri Jignesh Khakhar's own background combines architecture, doctoral scholarship and pedagogy. [1] His example makes the point that I am not arguing against qualifications. I am arguing against making them a substitute for evidence of the capacity to educate."
      },
      {
        "id": "tft-069",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-07.webp",
        "metadata": {
          "alt": "Diagram: a common studio connects different forms of expertise. Practice, scholarship and lived expertise meet in a co-taught studio and critique"
        }
      },
      {
        "id": "tft-070",
        "type": "heading",
        "content": "Selecting the founding faculty",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-071",
        "type": "text",
        "content": "A portfolio of beautiful artefacts or a distinguished record of scholarship is necessary evidence for some roles, but neither automatically demonstrates pedagogical ability. I would ask a candidate to teach at a table before appointing them to lead a studio."
      },
      {
        "id": "tft-072",
        "type": "text",
        "content": "**Professional depth.** Discuss an actual project, its constraints, and what changed through experience.\n**Intellectual curiosity.** Show how the candidate learns across disciplines and engages with unfamiliar evidence.\n**Articulation.** Lead a short critique; explain the reasoning without prescribing the student's answer.\n**Humility.** Reconsider a judgement when presented with contrary evidence or criticism.\n**Compassion.** Show patience, fairness and respect for students with different backgrounds and confidence levels.\n**Institution building.** Propose a durable studio culture, partnership, research practice or curriculum contribution.\n**Civic responsibility.** Demonstrate ethical reasoning and concern for people, society and nation through work and conduct, not a test of ideological agreement."
      },
      {
        "id": "tft-073",
        "type": "text",
        "content": "Use a transparent, role-specific rubric and a mixed panel of teachers and practitioners. Invite candidates to discuss both successes and limitations. Apply the statutory and accreditation requirements that govern the particular institution; design an appointment pathway that recognises relevant expertise within them. Evaluate actual teaching and mentorship after appointment, not the performance of an interview alone."
      },
      {
        "id": "tft-074",
        "type": "heading",
        "content": "What the school owes its teachers",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-075",
        "type": "text",
        "content": "The school cannot demand intellectual independence from its faculty while denying them the conditions required to practise it. Nor can it attract good practitioners, ask them to surrender their engagement with the world, and expect their experience to remain current indefinitely."
      },
      {
        "id": "tft-076",
        "type": "text",
        "content": "**Curriculum freedom.** Permit disciplined experimentation and revision within agreed learning outcomes.\n**Continued practice.** Protect time for professional engagement, collaborative projects and fieldwork with appropriate safeguards.\n**Fair remuneration.** Pay for teaching, preparation, mentorship and specialised expertise; recognise non-academic forms of knowledge.\n**Interdisciplinary collaboration.** Make shared studios possible; recognise the contribution of co-teachers.\n**Reflection and scholarship.** Support research, writing, inquiry, professional renewal and peer learning.\n**Autonomy and trust.** Protect honest critique, responsible research and documented academic decisions; ensure accountability and grievance processes."
      },
      {
        "id": "tft-077",
        "type": "text",
        "content": "The founding leadership needs to be accountable for these conditions. The criteria used to evaluate a teacher should recognise the depth of learning achieved, the quality of mentorship and the contribution to the school as well as professional work and research. A teacher is still learning, and the institution should make that possible."
      },
      {
        "id": "tft-078",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-08.webp",
        "metadata": {
          "alt": "Diagram: a teacher must remain a learner. Protected time, institutional trust and recognition support continued renewal of teaching and practice"
        }
      },
      {
        "id": "tft-079",
        "type": "heading",
        "content": "What the first teachers should assess",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-080",
        "type": "text",
        "content": "A design school signals its true priorities through its assessments. A jury can recognise visual craft and still ask whether a student's understanding of the world has developed. In [Article 002](/blog/training-designers-for-the-rooms-that-matter) I argued for the formation of consequential designers. Here the same argument becomes a responsibility of the people who assess them."
      },
      {
        "id": "tft-081",
        "type": "text",
        "content": "**01 Reasoning.** Can the learner explain decisions and defensible trade-offs?\n**02 Context.** What do they know about users, institutions, constraints and evidence?\n**03 Critique and revision.** Did they respond thoughtfully to feedback and failed attempts?\n**04 Craft and execution.** Is the work clear, accessible, consistent and technically sound?\n**05 Independence.** Can they challenge assumptions, including those of the teacher?\n**06 Consequence.** What outcomes are demonstrated, and what remains to be validated?\n**07 Ethical judgement.** Have they respected dignity, safety, consent and responsibility?"
      },
      {
        "id": "tft-082",
        "type": "text",
        "content": "I would use evidence portfolios, interim critiques, field records, prototypes, decision logs and reflective accounts. Assess the trajectory of the student's thinking, not merely the appearance of the final artefact. An excellent prototype and an honest account of uncertainty are not contradictory."
      },
      {
        "id": "tft-083",
        "type": "text",
        "content": "No student's assessment should depend on whether an external partner implements their proposal. A school can evaluate the rigour of their investigation and tests; actual consequences depend on implementation, institutional decisions and follow-up."
      },
      {
        "id": "tft-084",
        "type": "heading",
        "content": "VI. The Teaching Was Already Happening",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-085",
        "type": "text",
        "content": "I should declare the obvious personal stake: I am a practitioner making a case for the place of practitioners in design education. I would not want that stake to exempt my argument from scrutiny. I do not have a doctorate. My experience of teaching has been formed largely within practice rather than within a university."
      },
      {
        "id": "tft-086",
        "type": "text",
        "content": "My years at NID and my time leading young designers at Pinaca taught me two complementary things. I needed the freedom to arrive at my own questions. The juniors I mentored needed the context and guidance to recognise questions they had not yet learned to ask. I do not claim that the six people I led had identical journeys or that a workplace is the same thing as a university. What I recognise is the continuity of purpose."
      },
      {
        "id": "tft-087",
        "type": "text",
        "content": "I would like to see Indian design schools take that purpose seriously. Let them engage in partnerships with public institutions, form a national network of practitioner-educators, and share the learning from real studios without compromising the communities and institutions that made that learning possible. Create visiting fellowships, joint studios and peer exchanges between schools, regional craft communities, public-service organisations and experienced design teams."
      },
      {
        "id": "tft-088",
        "type": "text",
        "content": "A distinctly Indian education does not mean insulating students from the world. It means being sufficiently grounded in our own society and civilisation to engage the world without imitation, and sufficiently intellectually independent to examine our assumptions. The benchmark should be international in quality and Indian in the depth of its understanding."
      },
      {
        "id": "tft-089",
        "type": "text",
        "content": "**Schools:** shared curriculum and faculty exchange · **Practitioners:** field knowledge and sustained mentorship · **Public institutions:** real questions and authorised engagement"
      },
      {
        "id": "tft-090",
        "type": "text",
        "content": "*The teaching was already happening.*"
      },
      {
        "id": "tft-091",
        "type": "text",
        "content": "The shift I am arguing for is from teachers who can only describe the work to teachers who can help others understand and do it, and from students who study design to students who practise it under responsible, supervised conditions. Build the table first. The school will follow."
      },
      {
        "id": "tft-092",
        "type": "heading",
        "content": "The Brief — A Referral That Reaches the Hospital",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-093",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-09.webp",
        "metadata": {
          "alt": "Illustration: an ASHA worker and a student talking with a village woman outside a house"
        }
      },
      {
        "id": "tft-094",
        "type": "text",
        "content": "*Kalyana Karnataka · ten-week field studio*"
      },
      {
        "id": "tft-095",
        "type": "text",
        "content": "The situation is a proposed inquiry, not a finding. Imagine a pregnant woman in a tanda in Kalaburagi district whose care team has identified a need for referral. Her Accredited Social Health Activist (ASHA) may support communication with health services; the clinical assessment and referral decision belong to qualified health personnel. National maternal health programmes already provide for identifying, tracking and referring high-risk pregnancies, including established recording and follow-up processes. [11][12]"
      },
      {
        "id": "tft-096",
        "type": "text",
        "content": "The design question is not whether students can invent a new clinical system. It is whether a referral's essential, authorised information can reliably accompany the patient, so that receiving staff can understand its purpose and act within existing protocols."
      },
      {
        "id": "tft-097",
        "type": "text",
        "content": "At Kuteeram, I envisage an experiential learning base from which students may engage with rural administration, public infrastructure and community life as interconnected environments. The proposed field studio must be organised with willing institutional and community partners."
      },
      {
        "id": "tft-098",
        "type": "heading",
        "content": "From the village to the receiving desk",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-099",
        "type": "text",
        "content": "**01 Community contact.** ASHA supports communication and navigation, within her authorised role.\n**02 Clinical assessment.** Qualified health personnel determine referral and appropriate destination.\n**03 Existing referral and transport.** Authorised information accompanies the patient using approved channels; care is not delayed.\n**04 Receiving facility.** Staff acknowledge and use the referral information within existing protocols."
      },
      {
        "id": "tft-100",
        "type": "text",
        "content": "Begin by mapping existing records, referral processes, communication, languages and decision rights with authorised partners. Do not assume that the actual sequence matches the illustrative pathway above or that all referrals pass through the same facility."
      },
      {
        "id": "tft-101",
        "type": "text",
        "content": "Prototype a paper-first handover aid, optional basic-phone communication and a receiving-desk view only where they complement existing documentation and are judged appropriate by the clinical team. Design for limited connectivity, language diversity and different levels of literacy; do not redesign clinical criteria or invent a parallel record system."
      },
      {
        "id": "tft-102",
        "type": "text",
        "content": "**Prospective partners.** District Health Office, Kalaburagi; NHM Karnataka; ASHA facilitators; local health facilities and obstetric teams; willing community representatives.\n**Research boundary.** Study the communication and service journey, not clinical decision-making. No real patient records without lawful authorisation and approval."
      },
      {
        "id": "tft-103",
        "type": "image",
        "content": "/blog/the-first-teachers/fig-10.webp",
        "metadata": {
          "alt": "Diagram: design for continuity of authorised information. Community, clinical team, handover and receiving staff, linked by continuity of referral information. Illustrative pathway only"
        }
      },
      {
        "id": "tft-104",
        "type": "heading",
        "content": "The ten-week studio",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tft-105",
        "type": "text",
        "content": "**Weeks 1–3: Understand.** Obtain institutional permissions and appropriate ethics review; study existing workflows with trained staff and consenting participants. Trace authorised, de-identified cases or staff-led scenarios. Record unknowns.\n**Weeks 4–6: Make.** Co-design low-fidelity paper-first and phone-compatible handover prototypes. Compare alternatives with health workers; check accessibility, workload and consistency with official processes.\n**Weeks 7–10: Test and reflect.** Use invented cases in supervised, non-clinical simulation. Evaluate completeness, comprehension, acknowledgement, missing information and time to locate relevant information. Revise and report limitations."
      },
      {
        "id": "tft-106",
        "type": "text",
        "content": "Kuteeram would serve as a proposed learning base, not a healthcare provider or confirmed partner. Community participation must be voluntary, with meaningful consent, appropriate language and safeguards. Any activity constituting health research involving human participants should be reviewed according to applicable institutional and ICMR ethical requirements. [13] Do not delay care, observe emergencies without authorisation, or intervene in patient decisions. No student prototype enters live clinical use without clinical review, institutional approval and appropriate evaluation."
      },
      {
        "id": "tft-107",
        "type": "text",
        "content": "**Learning evidence.** Context map, evidence log, annotated prototypes, testing protocol, critique record and revised design.\n**What may be demonstrated.** Accuracy and usability of simulated handover tasks, accessibility and staff feedback within the test conditions.\n**What may not be claimed.** Reduced morbidity or mortality, faster treatment, or improved referral outcomes without separately authorised real-world evaluation."
      },
      {
        "id": "tft-108",
        "type": "text",
        "content": "The purpose of the studio is to form a designer who understands someone else's responsibility and works with, rather than around, the institution that carries it."
      },
      {
        "id": "tft-109",
        "type": "text",
        "content": "If you are building a school and wondering who should sit at its first tables, I would be glad to know you. Write to me at [vibhav.ux8@gmail.com](mailto:vibhav.ux8@gmail.com)."
      },
      {
        "id": "tft-110",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tft-111",
        "type": "text",
        "content": "[1] National Institute of Design. Jignesh Khakhar, faculty profile. [nid.edu](https://www.nid.edu/people/detail/jignesh-khakhar)"
      },
      {
        "id": "tft-112",
        "type": "text",
        "content": "[2] Polanyi, Michael. *The Tacit Dimension* (1966; University of Chicago Press edition, 2009). [press.uchicago.edu](https://press.uchicago.edu/ucp/books/book/chicago/T/bo6035368)"
      },
      {
        "id": "tft-113",
        "type": "text",
        "content": "[3] Sennett, Richard. *The Craftsman* (Yale University Press, 2008; paperback 2009). [yalebooks.yale.edu](https://yalebooks.yale.edu/book/9780300151190/the-craftsman/)"
      },
      {
        "id": "tft-114",
        "type": "text",
        "content": "[4] *Bṛhadāraṇyaka Upaniṣad*, 2.4.5, in Robert Ernest Hume, *The Thirteen Principal Upanishads* (Oxford University Press, 1921). [platonic-philosophy.org](https://platonic-philosophy.org/files/Upanishads.pdf)"
      },
      {
        "id": "tft-115",
        "type": "text",
        "content": "[5] Sangeet Natak Akademi. Music: overview of Indian classical music and the oral tradition. [sangeetnatak.gov.in](https://www.sangeetnatak.gov.in/sections/music)"
      },
      {
        "id": "tft-116",
        "type": "text",
        "content": "[6] *Taittirīya Upaniṣad*, Śikṣāvallī 1.11. Sanskrit and translation, Heritage IIT Kanpur. [heritage.iitk.ac.in](https://heritage.iitk.ac.in/TTU/section/419/read)"
      },
      {
        "id": "tft-117",
        "type": "text",
        "content": "[7] Getty Research Institute. Bauhaus: Building the New Artist, “Masters and Apprentices.” [getty.edu](https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/history/masters_apprentices/)"
      },
      {
        "id": "tft-118",
        "type": "text",
        "content": "[8] Getty Research Institute. “Albers Paper Exercises.” [getty.edu](https://www.getty.edu/research/exhibitions_events/exhibitions/bauhaus/new_artist/matter_materials/interactive/)"
      },
      {
        "id": "tft-119",
        "type": "text",
        "content": "[9] HfG-Archiv / Museum Ulm. History of the Ulm School of Design. [hfg-archiv.museumulm.de](https://hfg-archiv.museumulm.de/en/the-hfg-archive/history/)"
      },
      {
        "id": "tft-120",
        "type": "text",
        "content": "[10] National Institute of Design. History of NID (including the India Report and the institute’s establishment). [nid.edu](https://nid.edu/about/history-of-nid.html)"
      },
      {
        "id": "tft-121",
        "type": "text",
        "content": "[11] Ministry of Health and Family Welfare. Pradhan Mantri Surakshit Matritva Abhiyan, programme and extended programme overview. [pmsma.mohfw.gov.in](https://pmsma.mohfw.gov.in/about-scheme/)"
      },
      {
        "id": "tft-122",
        "type": "text",
        "content": "[12] Ministry of Health and Family Welfare. PMSMA Operational Framework, tracking and referral of high-risk pregnancies. [pmsma.mohfw.gov.in](https://pmsma.mohfw.gov.in/wp-content/uploads/2016/09/PMSMA_Operational_Framework.pdf)"
      },
      {
        "id": "tft-123",
        "type": "text",
        "content": "[13] Indian Council of Medical Research. National Ethical Guidelines for Biomedical and Health Research Involving Human Participants (2017). [icmr.gov.in](https://www.icmr.gov.in/icmrobject/custom_data/pdf/resource-guidelines/ICMR_Ethical_Guidelines_2017.pdf)"
      },
      {
        "id": "tft-124",
        "type": "text",
        "content": "*The NID and Pinaca accounts are the author’s firsthand recollections; no confidential operational details, individual student outcomes or measured project results are asserted. The field studio, illustrations and diagrams are conceptual proposals, not documentation of existing partnerships or observed clinical pathways.*"
      }
    ]
  },
  {
    "id": "canon-002",
    "title": "Training Designers for the Rooms That Matter",
    "excerpt": "Forming the consequential designer: what design education, recruitment and institutions must do to prepare designers for the public systems people cannot leave.",
    "date": "December 19, 2026",
    "readTime": "26 min read",
    "tags": [
      "Public Systems",
      "Design Education",
      "Leadership"
    ],
    "category": "DPI & Governance",
    "slug": "training-designers-for-the-rooms-that-matter",
    "image": "/blog/training-designers-for-the-rooms-that-matter/cover.jpg",
    "content": [
      {
        "id": "tdrm-001",
        "type": "text",
        "content": "*Forming the consequential designer*"
      },
      {
        "id": "tdrm-002",
        "type": "text",
        "content": "A companion to [The User Who Cannot Leave](/blog/the-user-who-cannot-leave) (Article 001)."
      },
      {
        "id": "tdrm-003",
        "type": "heading",
        "content": "I. The Beautiful Portfolio",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-004",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-01.webp",
        "metadata": {
          "alt": "Illustration: a design lead in conversation with two young designers at a table"
        }
      },
      {
        "id": "tdrm-005",
        "type": "text",
        "content": "When I joined the organisation in December 2023, there was no consciously articulated understanding of the kind of designer its work demanded. Before my arrival, the design function had largely depended on interns and very junior practitioners. The company was building technology for consequential environments, but the immediate expectation of design was considerably narrower: engineers needed someone to design the screens."
      },
      {
        "id": "tdrm-006",
        "type": "text",
        "content": "The distinction between designing a screen and understanding the world in which that screen would operate had not yet become an organisational concern. Some of the young designers I encountered had come to UX from engineering, through a creative inclination and a certification course. They could work with the tools. What surprised me was how little some knew about the world beyond them. In conversations, I encountered candidates unfamiliar with the location of major Indian cities and states, or with developments in public life that bore directly on the work we were doing."
      },
      {
        "id": "tdrm-007",
        "type": "text",
        "content": "This was not a question of scoring well in a general-knowledge examination. A designer need not know every district in India. But a designer who is to work on the country's public systems must possess a curiosity about the country itself: its people, geography, institutions, languages and the conditions under which its citizens live. Without that curiosity, research becomes an assigned procedure rather than a habit of mind."
      },
      {
        "id": "tdrm-008",
        "type": "text",
        "content": "When I was entrusted with leading the design team under the CTO, the question became practical. Our resources were limited. Ordinarily, we could afford designers with two or three years of experience at most. We could not simply purchase the maturity the work required. We had to recognise the potential for it."
      },
      {
        "id": "tdrm-009",
        "type": "heading",
        "content": "What a portfolio cannot tell you",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-010",
        "type": "text",
        "content": "The recruitment process we developed began well before the design assignment. A structured application asked candidates about their understanding of society, their communication, interest in research, willingness to travel and ability to work across languages and cultures. We then used two design tests and conversations to assess their ability to think, communicate and work with others. Competence in Figma was essential; it was not sufficient."
      },
      {
        "id": "tdrm-011",
        "type": "text",
        "content": "We received applications from established institutions, from younger design schools and from the growing UI/UX training ecosystem. Some had beautiful portfolios. Some had polished presentations and excellent craft. But a portfolio, by its nature, presents a problem after the uncertainty has been removed. It tells me how a designer represents the work. It does not necessarily tell me how that person responds when the brief is incomplete, an engineer disagrees, a public official cannot provide access, or a citizen makes nonsense of the designer's assumptions."
      },
      {
        "id": "tdrm-012",
        "type": "text",
        "content": "One young designer we hired was from Chennai, with about a year's experience. His ability to communicate and his familiarity with the place mattered. Another came from Kerala. His brother was a police officer and his father a forest guard. He had grown up near the culture of law enforcement and security. That exposure gave him a context for understanding the work that an interface assignment alone could not reveal. A third designer, with five years of experience and international exposure, excelled in the assignments and in communication. We could not retain her for long. Her expectations were higher, our resources limited, and the conditions rough."
      },
      {
        "id": "tdrm-013",
        "type": "text",
        "content": "I do not regard family background, travel opportunities or eloquence as qualifications in themselves. The relevant capacities are observable: curiosity, the willingness to listen, intellectual humility, perseverance and the ability to learn across difference. Those can be cultivated in people from very different circumstances."
      },
      {
        "id": "tdrm-014",
        "type": "text",
        "content": "The recruitment exercise made a second problem visible. We were not simply looking for designers who could function inside an established culture of design. We needed people who could help build a system that would honour good design. It did not yet exist."
      },
      {
        "id": "tdrm-015",
        "type": "heading",
        "content": "The intern who stayed",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-016",
        "type": "text",
        "content": "One design intern made me reconsider what I was looking for. When he started, I considered him the weakest member of the team. He struggled considerably with communication and confidence. He was not the obvious candidate to carry the work forward. Yet there was a fire in him: a willingness to persist through the toughest periods. When the team changed, he was the only one from that earlier team who remained and became part of the new one."
      },
      {
        "id": "tdrm-017",
        "type": "text",
        "content": "I do not offer his story as proof that the least polished candidate will become the most capable designer. Nor does survival by itself prove competence or justify difficult working conditions. It does, however, expose a limitation in judging a young person at a single moment. The potential to develop is not always visible in the performance of abilities already acquired."
      },
      {
        "id": "tdrm-018",
        "type": "text",
        "content": "In recruiting for this work, I would look for five things beyond the portfolio. None requires a particular social background, accent or pedigree. Each can be explored through a structured conversation and a short, realistic problem."
      },
      {
        "id": "tdrm-019",
        "type": "text",
        "content": "**Intellectual curiosity.** Does the candidate ask what is not known, seek context and resist premature conclusions?\n**Civic awareness.** Can they explain how a public service works, or identify what they would need to learn about it?\n**Resilience in uncertainty.** Can they stay engaged when the task is incomplete or contradictory, and recognise when to seek help?\n**Intellectual humility.** Can they listen, acknowledge an error and change a judgement in response to evidence?\n**Communication.** Can they explain their reasoning clearly, listen across differences and develop shared understanding?"
      },
      {
        "id": "tdrm-020",
        "type": "text",
        "content": "*The capacity to become a designer is not always visible in the design work someone has already done.*"
      },
      {
        "id": "tdrm-021",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-02.webp",
        "metadata": {
          "alt": "Diagram: potential is not a snapshot. Entry with low confidence and communication difficulties; persistence through change; continuity in the new team"
        }
      },
      {
        "id": "tdrm-022",
        "type": "heading",
        "content": "II. The Smallest Room in the House",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-023",
        "type": "text",
        "content": "Design schools are not foolish. The visible labour market, competition for placements, portfolio reviews and awards give students good reasons to become fluent in polished artefacts. Commercial craft matters, and a school that ignored it would fail its graduates. The danger is not in teaching it. The danger is in mistaking one environment of practice for the full territory of design."
      },
      {
        "id": "tdrm-024",
        "type": "text",
        "content": "Donald Schön described the contrast between tractable professional problems and the less determinate terrain where technical expertise alone cannot settle what ought to be done. [1] His metaphor of the high ground and the swamp is useful here, not because all consumer work is simple or all public work difficult, but because public institutions frequently combine competing purposes, unequal authority, uncertainty and obligations to people who cannot leave."
      },
      {
        "id": "tdrm-025",
        "type": "text",
        "content": "Article 001 argued that the absence of an alternative creates an obligation for the designer. This article asks what education must do to prepare a person to carry it. The answer cannot be another course in design thinking detached from the conditions of the work."
      },
      {
        "id": "tdrm-026",
        "type": "text",
        "content": "India is not without institutions that recognise this. NID's DESIS Lab describes social innovation and grassroots-oriented work; its Design Education programme explicitly acknowledges pedagogy as a professional discipline. Government initiatives such as the National Initiative for Design Innovation and UX4G have created avenues for learning and capability building. [2–4] The question is whether sustained exposure to consequential work becomes a normal part of the formation of designers, rather than an exceptional opportunity available to some."
      },
      {
        "id": "tdrm-027",
        "type": "text",
        "content": "My concern is that research can become a ritual: a few interviews, a persona, a journey map and a predetermined solution. The problem is not the use of these methods but their superficial application. If the student has not understood the society, the institution or the circumstances of the person before them, a beautifully documented process may still lead to a poor judgement. Intellectual and ethical formation deserves as much deliberate attention as visual craft."
      },
      {
        "id": "tdrm-028",
        "type": "text",
        "content": "**Craft:** quality of execution · **Context:** knowledge of the world · **Disposition:** ethical formation"
      },
      {
        "id": "tdrm-029",
        "type": "text",
        "content": "*What a school repeatedly rewards becomes part of a student's understanding of what the profession is for.*"
      },
      {
        "id": "tdrm-030",
        "type": "heading",
        "content": "A foundation wider than design",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-031",
        "type": "text",
        "content": "The designer of public systems cannot acquire enough understanding of India through interface exercises alone. I would make the following fields part of foundational design education, not as a burden of facts to memorise but as ways to interpret the country and the consequences of intervention."
      },
      {
        "id": "tdrm-032",
        "type": "text",
        "content": "**History, geography and culture.** Understand how settlement, language, social practices and regional histories shape access to services.\n**Sociology and behaviour.** Study social relationships, institutions, trust and the reasons people act differently in different circumstances.\n**Constitution and administration.** Understand rights, public mandates, administrative tiers, authority, accountability and avenues of redress.\n**Economics and development.** Examine livelihoods, public expenditure, distribution, scarcity and the cost of service failure to a household.\n**Technology and systems.** Read architectures, dependencies, data flows and failure modes; learn enough to converse rigorously with engineers.\n**Ethics and philosophy.** Examine duties, consequences, dignity and intellectual integrity; compare Indian and international traditions of thought.\n**Current affairs and geopolitics.** Follow public developments and consider how technological dependencies, policy changes and global events affect institutions."
      },
      {
        "id": "tdrm-033",
        "type": "text",
        "content": "Teachers need not turn designers into historians, economists or administrators. They should help students ask better questions of those disciplines. The test is whether a student can draw upon this knowledge in a real design decision, distinguish evidence from assumption and remain willing to learn."
      },
      {
        "id": "tdrm-034",
        "type": "heading",
        "content": "From first principles",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-035",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-03.webp",
        "metadata": {
          "alt": "Illustration: students and a teacher gathered around a model of a public building"
        }
      },
      {
        "id": "tdrm-036",
        "type": "text",
        "content": "Learning is shaped by the conditions under which it takes place. Research on learning transfer distinguishes being able to perform in familiar conditions from adapting knowledge to unfamiliar ones. [5] A student who has repeatedly practised clean briefs, readily available users and rapid demonstrations may be capable in those circumstances yet need substantial additional preparation elsewhere."
      },
      {
        "id": "tdrm-037",
        "type": "text",
        "content": "The remedy is to change the conditions of practice, not to lower the standard of craft. Put a fragmented institution, incomplete evidence, an inherited system, a person unlike the designer and meaningful constraints into the studio. Make the student justify a decision and revise it when new information arrives. Preserve the right to ask what is not known."
      },
      {
        "id": "tdrm-038",
        "type": "heading",
        "content": "The four fluencies of consequential design",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-039",
        "type": "text",
        "content": "Institutional fluency reads the organisation. Constraint fluency works within real limits while questioning avoidable ones. Plural fluency recognises the diversity of lives a design must accommodate. Consequence fluency follows the effects of decisions beyond the artefact."
      },
      {
        "id": "tdrm-040",
        "type": "text",
        "content": "These are not personality types. They are capacities that can be developed, practised and assessed. Beneath them lies a harder responsibility: to cultivate a disposition that values the quality of the public outcome even when the outcome brings no glory to the designer."
      },
      {
        "id": "tdrm-041",
        "type": "heading",
        "content": "Before the first screen",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-042",
        "type": "text",
        "content": "My preference is for a period of authorised field immersion before a substantial design project begins. The student enters the environment not as a consultant with a solution, but as a learner whose first duty is to understand."
      },
      {
        "id": "tdrm-043",
        "type": "text",
        "content": "**01 Observe.** Watch a service in ordinary operation without intervening. Record what happens, including workarounds, delays and uncertainty. Separate observation from interpretation.\n**02 Read the institution.** Trace roles, hierarchy, mandates, handovers and decision rights. Find out who can authorise a change and who must operate it.\n**03 Follow frontline work.** With appropriate permission, study the demands on the worker: workload, interruptions, tools, difficult decisions and competing priorities.\n**04 Listen to citizens.** Understand lived realities through patient, respectful conversations across language, geography and social circumstances. Arrange interpretation and accessible participation where needed.\n**05 Make knowledge visible.** Produce an evidence record, a service and authority map, a list of unknowns, and a problem statement that users and institutional partners can review."
      },
      {
        "id": "tdrm-044",
        "type": "text",
        "content": "Curiosity is the beginning of research, patience is its discipline, and the ability to communicate across differences is what makes it useful. Students should learn to notice before they classify and to listen before they propose. The first deliverable ought to demonstrate understanding, not a redesigned screen."
      },
      {
        "id": "tdrm-045",
        "type": "text",
        "content": "Access must be authorised and proportionate to the learning purpose. In sensitive environments, observe only what is permitted, obtain consent where appropriate, protect personal data and avoid disrupting public work. If access cannot be arranged, disclose the limitation and use approved material without pretending it is firsthand research."
      },
      {
        "id": "tdrm-046",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-04.webp",
        "metadata": {
          "alt": "Diagram: four complementary lenses for the same public service. Institutional: who holds authority? Constraint: what limits the work? Plural: whose lives must it serve? Consequence: what happens after a decision?"
        }
      },
      {
        "id": "tdrm-047",
        "type": "heading",
        "content": "III. Reading the Institution",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-048",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-05.webp",
        "metadata": {
          "alt": "Illustration: students mapping links between buildings on a model of a town"
        }
      },
      {
        "id": "tdrm-049",
        "type": "text",
        "content": "*Institutional fluency*"
      },
      {
        "id": "tdrm-050",
        "type": "text",
        "content": "A public system is not simply a service with a complicated interface. It is a network of authority, mandates, budgets, staffing, incentives and histories. A designer may understand the citizen's frustration perfectly and still produce a solution that cannot be implemented. A civil servant who appears reluctant to change a process may be answerable to an audit, a regulation or a superior whose requirements the designer has not yet understood."
      },
      {
        "id": "tdrm-051",
        "type": "text",
        "content": "The American health insurance marketplace provides a useful example. After HealthCare.gov's troubled launch in October 2013, the US Government Accountability Office identified weaknesses in contract planning, oversight and technical requirements. [6] The interface was only the most visible point of failure. An institution had to coordinate procurement, software delivery, capacity and responsibility for the service."
      },
      {
        "id": "tdrm-052",
        "type": "text",
        "content": "The designer need not become a lawyer, a procurement officer or a systems engineer. But they must be able to read those worlds, speak to people who inhabit them and understand who can authorise what."
      },
      {
        "id": "tdrm-053",
        "type": "heading",
        "content": "In the studio",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-054",
        "type": "text",
        "content": "Ask students to trace a real service from an application to a decision and an appeal. Require an institutional map, a record of dependencies and the identification of a person or body responsible for each material decision. Ask them to distinguish authority that is documented from authority they merely assume."
      },
      {
        "id": "tdrm-055",
        "type": "text",
        "content": "The assessment is not the elegance of the map. It is whether the proposed intervention could actually be owned, funded, operated and corrected."
      },
      {
        "id": "tdrm-056",
        "type": "heading",
        "content": "IV. Designing Into Constraint",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-057",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-06.webp",
        "metadata": {
          "alt": "Illustration: students building and testing a model access ramp"
        }
      },
      {
        "id": "tdrm-058",
        "type": "text",
        "content": "*Constraint fluency*"
      },
      {
        "id": "tdrm-059",
        "type": "text",
        "content": "Public work begins with what another generation has already built. A legacy system, an intermittent connection, a statutory form, a security procedure or an exhausted operator may not be negotiable on the designer's timescale. The blank canvas is a luxury the institution rarely offers."
      },
      {
        "id": "tdrm-060",
        "type": "text",
        "content": "Yet not every constraint deserves the same deference. A statutory requirement is not a software vendor's preference. An operational necessity is not an inherited habit. A restriction that protects the citizen is not the same as one that protects an inefficient arrangement from scrutiny. Good design requires the judgement to tell the difference."
      },
      {
        "id": "tdrm-061",
        "type": "text",
        "content": "The danger in celebrating constraint is that it can become an excuse to accept institutional failures. The danger in ignoring it is that the designer produces an immaculate artefact that dies at implementation. The craft lies between them: preserve the legitimate requirement, question the unnecessary burden, and work towards a practicable improvement."
      },
      {
        "id": "tdrm-062",
        "type": "heading",
        "content": "In the studio",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-063",
        "type": "text",
        "content": "Give students an inherited service, a fixed budget, a documented mandate and a realistic operational limit. Have them maintain a constraint register: what is required, what is assumed, who owns it, and whether it can be challenged. Ask for alternatives including an incremental change and a non-digital intervention. Test the proposal with the people who must operate it."
      },
      {
        "id": "tdrm-064",
        "type": "text",
        "content": "The student must explain not simply what was possible, but what was protected, what was compromised, and why."
      },
      {
        "id": "tdrm-065",
        "type": "heading",
        "content": "Design, engineering and intelligence",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-066",
        "type": "text",
        "content": "A sprint that begins with a demonstration of what AI can do has already framed the problem around the technology. In the organisation, sprint discussions repeatedly began with AI capabilities rather than a sufficiently researched understanding of the user environment. The starting question should be what the citizen or operator needs to accomplish, what obstructs them, and which part of that difficulty a technology can actually resolve."
      },
      {
        "id": "tdrm-067",
        "type": "text",
        "content": "Designers must acquire genuine technical literacy. Engineering is not an adversary, and design is not the decoration of engineering's output. Both disciplines must be able to interrogate the other: designers must understand implementation, and engineers must understand the environment in which their implementation will operate."
      },
      {
        "id": "tdrm-068",
        "type": "text",
        "content": "**1 Establish the need.** Designers and institutional partners agree on the problem with evidence from users before selecting a solution.\n**2 Compare means.** Designers and engineers compare changes to process, ordinary software and AI-enabled approaches against the same human and operational requirements.\n**3 Test the limits.** Assess reliability, error handling, accessibility, security, privacy and human review. Establish what should happen when the system is uncertain or unavailable.\n**4 Review consequences.** Evaluate the proposal jointly with legitimate users, frontline operators and institutional decision-makers. Revisit it if evidence contradicts the original assumptions."
      },
      {
        "id": "tdrm-069",
        "type": "text",
        "content": "This is not a rejection of AI. It is the discipline necessary to use it intelligently. A capable technology deserves a capable judgement about where it belongs. A designer should have sufficient autonomy to challenge a technology-first brief, and sufficient technical understanding to offer a credible alternative."
      },
      {
        "id": "tdrm-070",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-07.webp",
        "metadata": {
          "alt": "Diagram: from technology-first to problem-first collaboration. Technology first goes from AI capability to feature idea to seeking a use case; problem first goes from user evidence to design and engineering comparing options to testing with users. AI is one possible means, not the starting requirement"
        }
      },
      {
        "id": "tdrm-071",
        "type": "heading",
        "content": "V. The User Unlike You",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-072",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-08.webp",
        "metadata": {
          "alt": "Illustration: students listening to older community members, one in a wheelchair"
        }
      },
      {
        "id": "tdrm-073",
        "type": "text",
        "content": "*Plural fluency*"
      },
      {
        "id": "tdrm-074",
        "type": "text",
        "content": "It takes little imagination to design for someone whose circumstances resemble one's own. The greater educational challenge is to encounter the person who speaks another language, has a different relationship with technology, cannot read a lengthy form, shares a device, or has learned through experience not to trust the institution asking for information."
      },
      {
        "id": "tdrm-075",
        "type": "text",
        "content": "India's Constitution recognises 22 languages in its Eighth Schedule, and everyday linguistic diversity extends beyond that list. [7] A public service must be designed in the presence of this plurality, not with an imagined uniform citizen as its default. Nor should literacy, geography or disability become a shorthand for inability. People develop ways of navigating the world that an unfamiliar designer may fail to notice."
      },
      {
        "id": "tdrm-076",
        "type": "text",
        "content": "This is what I looked for when I asked candidates whether they were willing to travel and learn across languages and regions. Multilingualism is useful, but the underlying capacity is more fundamental: the willingness to be a stranger in someone else's world and to learn how that world works."
      },
      {
        "id": "tdrm-077",
        "type": "heading",
        "content": "In the studio",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-078",
        "type": "text",
        "content": "Require students to study the same service in distinct contexts, with consent and accessible participation. Include the frontline operator as well as the citizen. Examine language, connectivity, assistance, privacy and the cost of errors. Where direct access is not authorised, document the limits of proxies and avoid claiming that simulation equals research."
      },
      {
        "id": "tdrm-079",
        "type": "text",
        "content": "Assess whether the design extends real capability across varied circumstances, including people least well served by its default assumptions."
      },
      {
        "id": "tdrm-080",
        "type": "heading",
        "content": "VI. The Long, Invisible Clock",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-081",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-09.webp",
        "metadata": {
          "alt": "Illustration: students and a teacher studying a service journey laid out on a table"
        }
      },
      {
        "id": "tdrm-082",
        "type": "text",
        "content": "*Consequence fluency*"
      },
      {
        "id": "tdrm-083",
        "type": "text",
        "content": "The most consequential outcome of a design may be an event that never happens. The mistaken identity that is corrected before action. The application that does not disappear. The person who can finally obtain a service without an intermediary. Some of these effects can be measured quickly. Others emerge over years; some remain difficult to attribute to a single intervention."
      },
      {
        "id": "tdrm-084",
        "type": "text",
        "content": "The designer must learn to distinguish the performance of the interface from the performance of the service and the consequences for the person. A quick transaction does not necessarily mean a just decision. A high completion rate can conceal the people who never reached the form. Measuring success requires asking who is excluded, what occurs when the system fails and whether the person has a viable means of redress."
      },
      {
        "id": "tdrm-085",
        "type": "text",
        "content": "This fluency includes teachable skills: risk analysis, accessibility evaluation, outcome measurement, failure recovery and ethical reasoning. But an assessment can only reveal how a student has acted in given circumstances, not guarantee the depth of their future professional commitment."
      },
      {
        "id": "tdrm-086",
        "type": "heading",
        "content": "In the studio",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-087",
        "type": "text",
        "content": "Ask students to create a consequence register. For each design decision, identify intended benefits, unintended harms, affected groups, unknowns and safeguards. Establish baseline measures and a realistic plan for testing and monitoring. Include errors avoided, successful recovery, accessibility and complaints. Document what a prototype cannot establish."
      },
      {
        "id": "tdrm-088",
        "type": "text",
        "content": "The designer's responsibility does not cease when the work looks complete. It extends to the people who must live with what the work has become."
      },
      {
        "id": "tdrm-089",
        "type": "heading",
        "content": "Assess the judgement, not only the artefact",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-090",
        "type": "text",
        "content": "A consequential design studio must still insist on excellent craft. But a polished screen cannot compensate for a misunderstood institution, a weak research process or an intervention that makes a vulnerable person's task harder. I would assess these dimensions together, and require a student to make the evidence for each visible."
      },
      {
        "id": "tdrm-091",
        "type": "text",
        "content": "**Research and context.** Quality of observation; understanding of people, authority and constraints; honesty about gaps in evidence.\n**Reasoning and judgement.** Ability to explain decisions, consider alternatives and revise assumptions.\n**Competing priorities.** Recognition of legitimate mandates and constraints; defensible trade-offs and the interests of affected groups.\n**User and institutional outcomes.** Evidence of usability, accessibility, recovery from failure and practicability; a credible plan to measure impact after implementation.\n**Iteration and criticism.** How the student responds to feedback, unexpected findings and unsuccessful attempts.\n**Craft and execution.** Clarity, consistency, accessibility and technical quality of the final artefact, with sufficient detail for implementation."
      },
      {
        "id": "tdrm-092",
        "type": "text",
        "content": "Assess the work across the project, not only during the final jury. Require intermediate critique, a decision log and a reflection on what changed. Evaluate impact honestly: a prototype can demonstrate comprehension or usability under test conditions; it cannot establish population-scale outcomes before deployment."
      },
      {
        "id": "tdrm-093",
        "type": "text",
        "content": "*Reward the student for the quality of the judgement that produced the design, as much as for the design that judgement produced.*"
      },
      {
        "id": "tdrm-094",
        "type": "heading",
        "content": "VII. Caught, Not Taught",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-095",
        "type": "text",
        "content": "*Competence can be taught.\nJudgement must be exercised.\nDisposition must be cultivated.*"
      },
      {
        "id": "tdrm-096",
        "type": "text",
        "content": "Schön's reflective practicum places learners in a setting where they can experiment with professional judgement under coaching. [1] The related idea of cognitive apprenticeship makes expert reasoning visible: the learner observes, attempts, articulates and reflects, with support gradually withdrawn. [8] Neither approach is a claim that a student can acquire expertise merely by standing beside an expert."
      },
      {
        "id": "tdrm-097",
        "type": "text",
        "content": "Indian traditions of learning can provide a foundational language for ethical formation alongside contemporary pedagogies. I use four terms as lenses on practice, not as a claim that India possessed one historical system of design education."
      },
      {
        "id": "tdrm-098",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-10.webp",
        "metadata": {
          "alt": "Illustration: a student reading at a desk by an open doorway"
        }
      },
      {
        "id": "tdrm-099",
        "type": "heading",
        "content": "अधिकार adhikāra / Readiness and responsibility",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-100",
        "type": "text",
        "content": "The word can denote entitlement, qualification or authority. [9] In this educational context, it invites us to think about readiness to undertake the work. A teacher is responsible not only for recognising readiness but for helping it develop. A recruitment process should look for evidence of learning potential, not social privilege or ideological agreement."
      },
      {
        "id": "tdrm-101",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-11.webp",
        "metadata": {
          "alt": "Illustration: a hand arranging a sequence of small block stairs"
        }
      },
      {
        "id": "tdrm-102",
        "type": "heading",
        "content": "अभ्यास abhyāsa / Disciplined practice",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-103",
        "type": "text",
        "content": "The Bhagavad Gītā associates sustained practice with the discipline of the mind. [10] The application to design is an analogy: repeated encounters with evidence, resistance and correction can develop habits of attention that a single workshop cannot."
      },
      {
        "id": "tdrm-104",
        "type": "text",
        "content": "Practice should involve more than repeating a design exercise until it looks polished. It should expose the student to feedback that may unsettle their first judgement: a contradictory interview, an unavailable resource, a process that breaks under ordinary conditions, a colleague who sees an overlooked risk. Let students attempt a response, examine its shortcomings and attempt a better one. A school can cultivate this discipline by rewarding the quality of revision, not simply the confidence of the first presentation."
      },
      {
        "id": "tdrm-105",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-12.webp",
        "metadata": {
          "alt": "Diagram: abhyāsa as a learning cycle. Attempt a considered response, encounter evidence, reflect on the shortcomings, revise, and repeat"
        }
      },
      {
        "id": "tdrm-106",
        "type": "heading",
        "content": "The disposition of the practitioner",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-107",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-13.webp",
        "metadata": {
          "alt": "Illustration: an older practitioner working on a model while a student watches closely"
        }
      },
      {
        "id": "tdrm-108",
        "type": "heading",
        "content": "गुरु–शिष्य guru–śiṣya / Learning in relationship",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-109",
        "type": "text",
        "content": "A learner observes how a practitioner attends to the problem, handles disagreement and changes a judgement when the evidence demands it. Contemporary mentorship must also protect independent thought and the right to challenge authority. Proximity to a mentor is insufficient when the mentor's example is poor."
      },
      {
        "id": "tdrm-110",
        "type": "text",
        "content": "The mentor's responsibility is to expose a young person to the complexity of practice, to explain the reasons for a decision and to challenge that person's assumptions through dialogue. Responsibility should be entrusted gradually, in proportion to demonstrated readiness and with supervision appropriate to the consequences of the work. The objective is to teach a person how to think, not what to think."
      },
      {
        "id": "tdrm-111",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-14.webp",
        "metadata": {
          "alt": "Diagram: mentorship, where responsibility grows with demonstrated readiness. Observe, attempt under guidance, challenge with evidence, own bounded responsibility"
        }
      },
      {
        "id": "tdrm-112",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-15.webp",
        "metadata": {
          "alt": "Illustration: a student with a backpack walking along a tree-lined path"
        }
      },
      {
        "id": "tdrm-113",
        "type": "heading",
        "content": "श्रद्धा śraddhā / Sustained commitment",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-114",
        "type": "text",
        "content": "In the Gītā, śraddhā is related to faith and the pursuit of knowledge. [10] Here I use it in a contemporary professional sense: confidence that careful work on a difficult public problem is worth the time it requires. It is not blind loyalty to an organisation or an excuse for sacrifice without support."
      },
      {
        "id": "tdrm-115",
        "type": "text",
        "content": "The same principle applies to the faculty of a school. What they treat as important, what they insist on knowing before making a decision, whose inconvenience they refuse to ignore: these teach even when nothing is being formally taught. We cannot assess the inner life of a student. We can assess the conduct made possible by that orientation."
      },
      {
        "id": "tdrm-116",
        "type": "text",
        "content": "The mentor must make their reasoning visible and their authority accountable. This is why guided practice, feedback and reflection belong within the curriculum, not alongside it as informal enrichment."
      },
      {
        "id": "tdrm-117",
        "type": "text",
        "content": "India's pedagogical and ethical traditions are not a substitute for comparative inquiry. A learner should be free to examine where these ideas converge with or differ from contemporary international approaches. Their significance lies in the conduct they cultivate: an independent thinker, a compassionate human being, a professional with the courage to defend a considered judgement, and a lifelong learner."
      },
      {
        "id": "tdrm-118",
        "type": "heading",
        "content": "Institutions that build the rooms",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-119",
        "type": "text",
        "content": "The British Government Digital Service's Academy reported training 10,000 learners by its fifth year in 2019, across digital and technology skills. The contemporary Government School of Design describes a model combining practice, peer learning and professional development for civil servants. [11,12] In America, the launch of the US Digital Service in 2014 and the establishment of 18F showed how design and technical expertise could be brought closer to federal service delivery. [13,14] They also demonstrate the fragility of institutional capacity: 18F's team was dismantled in 2025. [15]"
      },
      {
        "id": "tdrm-120",
        "type": "text",
        "content": "India offers a different example. Barefoot College in Tilonia has offered residential training in solar engineering to rural women with varying levels of literacy. [16] It challenges the assumption that formal credentials alone determine who can develop technical capability. The comparison is not that solar engineering and consequential design are identical. It is that sustained practical learning, in conditions meaningful to the learner, can develop competence that conventional selection mechanisms may overlook."
      },
      {
        "id": "tdrm-121",
        "type": "text",
        "content": "These examples do not prove that any apprenticeship automatically forms an ethically responsible designer. They show that organisations can deliberately create conditions for learning. It is surely possible for India's design schools and public institutions to do so together."
      },
      {
        "id": "tdrm-122",
        "type": "heading",
        "content": "A practical sequence for the design school",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-123",
        "type": "text",
        "content": "**01 Observe.** Context study: map institutions, users, mandates and uncertainties.\n**02 Practise.** Supervised public-interest studio: investigate, prototype, test and revise.\n**03 Reflect.** Defend decisions, examine consequences and record limits.\n**04 Return.** Apply the learning in another context; examine what transfers."
      },
      {
        "id": "tdrm-124",
        "type": "text",
        "content": "The compulsory public-interest studio is an achievable beginning. It must be preceded by contextual study and followed by reflection. Existing Indian initiatives can be partners rather than treated as if they did not exist. Students deserve supervision, authorised access, resources, realistic briefs and clear protection from being used as unpaid substitutes for permanent staff."
      },
      {
        "id": "tdrm-125",
        "type": "heading",
        "content": "A public-interest studio for every student",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-126",
        "type": "text",
        "content": "I would make at least one supervised studio in consequential design a requirement of a design degree. Schools may begin with accessible local partners. The essential condition is that the brief asks the student to understand an actual public purpose, not merely imagine a government-themed application."
      },
      {
        "id": "tdrm-127",
        "type": "text",
        "content": "**Rural administration and welfare.** Follow a benefit or certificate journey from application to decision, error correction and appeal.\n**Courts and justice.** Examine the information needs of litigants, advocates and registry staff without accessing confidential case material.\n**Ageing and disability.** Study how assistance, language, accessibility and control over personal decisions influence service use.\n**Police and emergency services.** Study a safe, authorised public-facing workflow such as reporting a loss or requesting assistance.\n**Public health.** Examine a hospital service journey with patient dignity, confidentiality, staff workload and access in view.\n**Disaster management and civic infrastructure.** Consider the clarity and accessibility of public warnings, relief information or public maintenance reporting."
      },
      {
        "id": "tdrm-128",
        "type": "text",
        "content": "Different schools will have access to different partners and environments. They should design briefs with clear learning goals, authorised access, a trained supervisor and ethical review appropriate to the task. Each student should produce evidence of the four fluencies and be assessed on the six dimensions of judgement and craft. The six-week Maharashtra brief at the end of this article is one way to translate that proposition into a studio."
      },
      {
        "id": "tdrm-129",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-16.webp",
        "metadata": {
          "alt": "Diagram: a supervised studio is a partnership, not a simulated brief. The design school, a public institution, and people and workers together support a student team that investigates, designs and reflects"
        }
      },
      {
        "id": "tdrm-130",
        "type": "heading",
        "content": "From a studio to a national capability",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-131",
        "type": "text",
        "content": "A country's ability to design the systems through which its citizens encounter the state is part of its institutional capability. It should not depend entirely on the initiative of a few designers or the accident of an unusually receptive organisation. I propose six mutually supporting measures for India."
      },
      {
        "id": "tdrm-132",
        "type": "text",
        "content": "**Specialised postgraduate study.** Design schools develop programmes in consequential design, bringing policy, technology, research, ethics and multidisciplinary practice together.\n**Institutional partnerships.** Schools and government bodies agree on supervised studios, legitimate user access and useful, bounded problems.\n**Public-interest fellowships.** Fund structured placements for emerging designers and mid-career practitioners, with mentoring and fair compensation.\n**Permanent multidisciplinary teams.** Public institutions build or commission teams with design, engineering, domain, research and operational expertise, with meaningful design participation in decisions.\n**Research centres.** Create or strengthen national centres that study public-service design, accessibility, institutional constraints and outcomes; share non-sensitive findings and methods.\n**Design leadership.** Invest in experienced leaders who can advocate for user research, quality standards, career development and long-term service outcomes."
      },
      {
        "id": "tdrm-133",
        "type": "text",
        "content": "These are proposals, not claims about a programme that already exists. Implementation should start with willing institutions and demonstrable learning outcomes, then extend what works. Responsibility is shared: educators form judgement; young designers cultivate it; engineering and recruitment leaders create conditions in which it can develop; public institutions authorise access, decide priorities and remain accountable for consequences."
      },
      {
        "id": "tdrm-134",
        "type": "heading",
        "content": "VIII. The Rooms Still Waiting",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-135",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-17.webp",
        "metadata": {
          "alt": "Illustration: students watching an elderly citizen speak with an official at a service counter"
        }
      },
      {
        "id": "tdrm-136",
        "type": "text",
        "content": "The recruiting exercise taught me that selection, formation and sustenance belong to the same question. One may identify a person with curiosity and craft, develop those capacities through experience and still lose that person because the organisation cannot offer the resources or professional conditions the work deserves."
      },
      {
        "id": "tdrm-137",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-18.webp",
        "metadata": {
          "alt": "Diagram: a capable designer needs an institution capable of sustaining design. Professional conditions: fair remuneration and dignity, psychological safety, mentorship and career growth. Institutional conditions: authorised access and fieldwork, design autonomy with engineering, leadership accountability. Resilience is not a substitute for these conditions"
        }
      },
      {
        "id": "tdrm-138",
        "type": "text",
        "content": "Resilience is valuable. It is not a justification for a rough workplace. A designer should be able to question a brief without fear, obtain legitimate access to evidence and collaborate with engineering as an equal. Fair remuneration, psychological safety, professional dignity, meaningful assignments, mentorship and a visible path of career advancement are not peripheral benefits. They are conditions for building and retaining capability."
      },
      {
        "id": "tdrm-139",
        "type": "text",
        "content": "Organisations should make authorised user access and field visits a normal condition of major projects, not a privilege held only by leadership. They should include design in institutional decisions before the solution has been selected and grant the team the autonomy required to challenge deficient briefs. The leadership of the institution must remain accountable for design quality and the long-term consequences of its work."
      },
      {
        "id": "tdrm-140",
        "type": "text",
        "content": "The first step for a school is modest enough to begin: one required studio built around a consequential brief, with a real institutional partner and experienced supervision. Not every student must choose public-sector work. But each should have the opportunity to understand what designing for a person without an alternative entails."
      },
      {
        "id": "tdrm-141",
        "type": "text",
        "content": "The deeper thing we can give young designers, alongside their beautiful portfolios, is a reason. Tell them why the systems through which people encounter the state are worth the attention of a capable designer. Then give them the opportunity to experience that work, a mentor who can help them understand it, and an institution that will allow them to do it well."
      },
      {
        "id": "tdrm-142",
        "type": "text",
        "content": "**Select:** recognise potential · **Form:** develop judgement · **Sustain:** build the conditions"
      },
      {
        "id": "tdrm-143",
        "type": "text",
        "content": "I regard this as a civilisational responsibility. Not because every designer must work for the state, or because the private sector is less worthy of attention, but because the quality of the institutions through which people live together deserves the attention of our most thoughtful practitioners. In India, the project of forming those practitioners belongs to educators, institutions and the profession itself."
      },
      {
        "id": "tdrm-144",
        "type": "text",
        "content": "*So put students in the rooms that matter, early. Stand them beside people who carry the disposition. Grade them on the citizen they served, not only on the screen they shipped. Then watch who comes back angrier about the citizen than about the portfolio.*"
      },
      {
        "id": "tdrm-145",
        "type": "heading",
        "content": "The Brief — Breaking the Spell of a Digital Arrest",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-146",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-19.webp",
        "metadata": {
          "alt": "Illustration: a young woman helping an older man check a message on his phone"
        }
      },
      {
        "id": "tdrm-147",
        "type": "text",
        "content": "*Maharashtra · six-week supervised studio*"
      },
      {
        "id": "tdrm-148",
        "type": "text",
        "content": "A Maharashtra Assembly statement reported 10,505 registered cyber financial fraud cases between January 2025 and May 2026. The figure includes different types of cyber financial fraud, not just digital-arrest scams. [17] The Ministry of Home Affairs has warned citizens about criminals impersonating authorities to coerce payments. [18] In May 2026 the CBI announced ABHAY, a tool for verifying purported CBI notices. [19]"
      },
      {
        "id": "tdrm-149",
        "type": "text",
        "content": "The fictional user is a retired person in Pune, frightened by a purported official and convinced that ending a call is an offence. Unlike Article 001's institutionally bound user, this person is being coerced by a false claim of authority. The design task is to restore a safe way to exit, verify and seek help."
      },
      {
        "id": "tdrm-150",
        "type": "heading",
        "content": "The design question",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-151",
        "type": "text",
        "content": "How might a citizen regain the confidence and practical means to interrupt coercion, independently verify authority and access help before financial loss occurs?"
      },
      {
        "id": "tdrm-152",
        "type": "text",
        "content": "Propose a coordinated service blueprint linking a bank's fraud-prevention intervention, the helpline or authorised reporting channel, and access to trusted assistance. Consider non-smartphone users, language, disability, privacy and the risk that an inappropriate warning or delay could obstruct a legitimate payment."
      },
      {
        "id": "tdrm-153",
        "type": "text",
        "content": "Approach Maharashtra Cyber, a bank's fraud-prevention team, senior citizens' associations and relevant authorised reporting services as prospective partners, not as confirmed participants. Begin with a map of existing official guidance and verification tools rather than inventing a parallel authority."
      },
      {
        "id": "tdrm-154",
        "type": "heading",
        "content": "Studio programme and assessment",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-155",
        "type": "text",
        "content": "**Week 1.** Map existing official guidance, service channels and actors.\n**Week 2.** Study varied user contexts through authorised research or simulation with consenting participants.\n**Weeks 3–4.** Develop service blueprint and intervention prototypes; identify safeguards.\n**Week 5.** Test comprehension, safe exit and verification with consenting participants.\n**Week 6.** Present revised design, implementation dependencies and limits of evidence."
      },
      {
        "id": "tdrm-156",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-20.webp",
        "metadata": {
          "alt": "Diagram: conceptual service blueprint for restoring citizen agency. The citizen journey runs interrupt, verify, seek help, recover agency, supported by the bank, an official channel and trusted assistance"
        }
      },
      {
        "id": "tdrm-157",
        "type": "heading",
        "content": "Assess the four fluencies",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tdrm-158",
        "type": "text",
        "content": "**Institutional.** Document responsibilities, authority and ownership.\n**Constraint.** Show feasible interventions, trade-offs and operational limits.\n**Plural.** Demonstrate accessibility, linguistic and contextual fit.\n**Consequence.** Evaluate comprehension, recovery, potential harm and evidence limits."
      },
      {
        "id": "tdrm-159",
        "type": "text",
        "content": "Apply Section VI’s six assessment dimensions alongside the four fluencies."
      },
      {
        "id": "tdrm-160",
        "type": "heading",
        "content": "Ethical conditions",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tdrm-161",
        "type": "text",
        "content": "Use fictional or sanitised case materials; never reproduce operational scam scripts, solicit credentials, simulate deceptive calls to unsuspecting people, or use real victim records without authorisation. Role-play only with informed, consenting participants who can stop at any point. Avoid recruiting people presently in distress. Evaluate comprehension, independent verification and safe exit without claiming that a six-week prototype has prevented actual fraud. Treat proposed financial interventions as subject to bank, legal and regulatory review."
      },
      {
        "id": "tdrm-162",
        "type": "text",
        "content": "The work is successful when it strengthens the person's agency, while remaining honest about the evidence it has and the consequences it cannot yet establish."
      },
      {
        "id": "tdrm-163",
        "type": "image",
        "content": "/blog/training-designers-for-the-rooms-that-matter/fig-21.webp",
        "metadata": {
          "alt": "Diagram: what the studio can and cannot establish. Testable in the studio: comprehension of guidance, independent verification, ability to exit safely, usability in consenting role-play. Not established by a prototype: actual fraud prevented, financial losses avoided at scale, real-world institutional outcomes, regulatory acceptance"
        }
      },
      {
        "id": "tdrm-164",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tdrm-165",
        "type": "text",
        "content": "[1] Schön, Donald A. (1983; 1987). *The Reflective Practitioner*. Basic Books; *Educating the Reflective Practitioner*. Jossey-Bass. [eric.ed.gov](https://eric.ed.gov/?id=ED295518)"
      },
      {
        "id": "tdrm-166",
        "type": "text",
        "content": "[2] National Institute of Design. DESIS Lab; M.Des. Design Education programme. [DESIS Lab](https://sites.google.com/nid.edu/niddesislab/home) · [Design Education programme](https://www.nid.edu/academics/programmes/master-of-design-mdes/design-education-mdes.html)"
      },
      {
        "id": "tdrm-167",
        "type": "text",
        "content": "[3] Ministry of Education, India. National Initiative for Design Innovation. [education-nidi.in](https://www.education-nidi.in/)"
      },
      {
        "id": "tdrm-168",
        "type": "text",
        "content": "[4] Ministry of Electronics and Information Technology, India. UX4G: Workshops. [ux4g.gov.in](https://www.ux4g.gov.in/community/events/workshops)"
      },
      {
        "id": "tdrm-169",
        "type": "text",
        "content": "[5] National Research Council (2000). *How People Learn: Brain, Mind, Experience, and School*. National Academies Press, chapter 3. [doi.org](https://doi.org/10.17226/9853)"
      },
      {
        "id": "tdrm-170",
        "type": "text",
        "content": "[6] U.S. Government Accountability Office (2014). Healthcare.gov: Ineffective Planning and Oversight Practices Underscore the Need for Improved Contract Management. GAO-14-694. [gao.gov](https://www.gao.gov/products/gao-14-694)"
      },
      {
        "id": "tdrm-171",
        "type": "text",
        "content": "[7] Ministry of Home Affairs, India. Eighth Schedule of the Constitution. [mha.gov.in](https://www.mha.gov.in/sites/default/files/Eighth_Schedule.pdf)"
      },
      {
        "id": "tdrm-172",
        "type": "text",
        "content": "[8] Collins, A., Brown, J. S., & Holum, A. (1991). Cognitive Apprenticeship: Making Thinking Visible. *American Educator*, 15(3), 6–11, 38–46. [eric.ed.gov](https://eric.ed.gov/?id=EJ440511)"
      },
      {
        "id": "tdrm-173",
        "type": "text",
        "content": "[9] Monier-Williams, M. (1899). *A Sanskrit-English Dictionary*. Digital edition, University of Hyderabad. [sanskrit.uohyd.ac.in](https://sanskrit.uohyd.ac.in/SKT/DICO/index.en.html)"
      },
      {
        "id": "tdrm-174",
        "type": "text",
        "content": "[10] *Bhagavad Gītā*, 4.39 and 6.35. IIT Kanpur, Gita Supersite (Sanskrit text and translations). [4.39](https://heritage.iitk.ac.in/SBG/4.39?script=pa) · [6.35](https://heritage.iitk.ac.in/SBG/6.35)"
      },
      {
        "id": "tdrm-175",
        "type": "text",
        "content": "[11] Government Digital Service (20 February 2019). GDS Academy turns 5 and celebrates training 10,000 students. [gds.blog.gov.uk](https://gds.blog.gov.uk/2019/02/20/gds-academy-turns-5-and-celebrates-training-10000-students/)"
      },
      {
        "id": "tdrm-176",
        "type": "text",
        "content": "[12] UK Government School of Design. About. [schoolofdesign.gov.uk](https://schoolofdesign.gov.uk/about/)"
      },
      {
        "id": "tdrm-177",
        "type": "text",
        "content": "[13] The White House (11 August 2014). Fact sheet: Improving and Simplifying Digital Services. [obamawhitehouse.archives.gov](https://obamawhitehouse.archives.gov/the-press-office/2014/08/11/fact-sheet-improving-and-simplifying-digital-services)"
      },
      {
        "id": "tdrm-178",
        "type": "text",
        "content": "[14] U.S. General Services Administration (19 March 2024). At 10 years, GSA’s tech consulting team 18F celebrates. [gsa.gov](https://www.gsa.gov/about-gsa/newsroom/news-releases/at-10-years-gsas-tech-consulting-team-18f-cele-03192024)"
      },
      {
        "id": "tdrm-179",
        "type": "text",
        "content": "[15] Reuters (1 March 2025). Musk’s DOGE fires federal tech team that built free tax-filing site. [reuters.com](https://www.reuters.com/world/us/musks-doge-fires-federal-tech-team-that-built-free-tax-filing-site-2025-03-01/)"
      },
      {
        "id": "tdrm-180",
        "type": "text",
        "content": "[16] WIPO Magazine (3 June 2009). Barefoot College, Teaching Grandmothers to be Solar Engineers. [wipo.int](https://www.wipo.int/en/web/wipo-magazine/articles/barefoot-college-teaching-grandmothers-to-be-solar-engineers-36804)"
      },
      {
        "id": "tdrm-181",
        "type": "text",
        "content": "[17] Press Trust of India (23 June 2026). Maharashtra reported 10,505 cyber fraud cases in over 1 year, 2,379 accused held: CM Fadnavis. ThePrint. [theprint.in](https://theprint.in/india/maharashtra-reported-10505-cyber-fraud-cases-in-over-1-year-2379-accused-held-cm-fadnavis/2967608/)"
      },
      {
        "id": "tdrm-182",
        "type": "text",
        "content": "[18] Press Information Bureau, Ministry of Home Affairs (14 May 2024). Alert against incidents of blackmail and digital arrest. [pib.gov.in](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2020570&lang=2&reg=48)"
      },
      {
        "id": "tdrm-183",
        "type": "text",
        "content": "[19] Press Information Bureau (15 May 2026). CBI launches ABHAY to verify notices. [pib.gov.in](https://www.pib.gov.in/PressReleasePage.aspx?PRID=2261539&lang=2&reg=48)"
      },
      {
        "id": "tdrm-184",
        "type": "text",
        "content": "*The recruitment account is based on the author’s firsthand experience. Illustrations are conceptual, not documentary depictions of actual candidates or institutions.*"
      }
    ]
  },
  {
    "id": "canon-001-part-2",
    "title": "The User Who Cannot Leave, Part 2",
    "excerpt": "Towards a philosophy and practice of consequential design: the new builders, holding a people together, and what designers do with the knowing.",
    "date": "December 18, 2026",
    "readTime": "18 min read",
    "tags": [
      "Public Systems",
      "LEA & Defence",
      "Human Factors"
    ],
    "category": "LEA & Defence",
    "slug": "the-user-who-cannot-leave-part-2",
    "image": "/blog/the-user-who-cannot-leave-part-2/cover.jpg",
    "content": [
      {
        "id": "tuwcl2-001",
        "type": "text",
        "content": "*Part 2: Towards a philosophy and practice of consequential design*"
      },
      {
        "id": "tuwcl2-002",
        "type": "text",
        "content": "This is the second part of the essay. Start with [Part 1: Understanding the problem and the institution](/blog/the-user-who-cannot-leave)."
      },
      {
        "id": "tuwcl2-003",
        "type": "heading",
        "content": "VI. The New Builders",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl2-004",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-01.webp",
        "metadata": {
          "alt": "A row of tower blocks rising in height"
        }
      },
      {
        "id": "tuwcl2-005",
        "type": "text",
        "content": "There is cause for something more than diagnosis. A new generation of Indian companies is assembling parts of the technological and professional capacity these environments require. Sarvam AI develops speech, language and translation models with an emphasis on Indian languages. Pinaca describes its work as AI and cyber technology for national security. Specialist design practices such as ZEUX Innovation bring usability engineering and interaction design into complex digital work. [15–17]"
      },
      {
        "id": "tuwcl2-006",
        "type": "text",
        "content": "These are illustrative examples of different capabilities, not an endorsement or an evaluation of their outcomes. Their significance lies in the possibility of bringing together forms of knowledge that have too often developed in isolation: those who build the intelligence, those who turn it into instruments and those who examine how a human being encounters them."
      },
      {
        "id": "tuwcl2-007",
        "type": "heading",
        "content": "Beyond the engineering organisation",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-008",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-02.webp",
        "metadata": {
          "alt": "Diagram: engineering, domain expertise and human-centred design together establish operational suitability"
        }
      },
      {
        "id": "tuwcl2-009",
        "type": "text",
        "content": "An engineering organisation can establish whether a machine performs according to its technical specification. A domain expert can examine whether its functions correspond to an operational requirement. A designer can investigate whether the human being can understand, operate and question it under the conditions in which it will be used."
      },
      {
        "id": "tuwcl2-010",
        "type": "text",
        "content": "None of these perspectives is sufficient alone. The difficulty begins when one becomes the organising intelligence of the process, and the others are invited after fundamental decisions have been made. Design cannot fulfil its responsibility if it can influence only the appearance of decisions taken elsewhere. Engineering cannot fulfil its larger purpose if it is asked to solve a problem whose human dimensions have never been adequately examined."
      },
      {
        "id": "tuwcl2-011",
        "type": "text",
        "content": "The designer must be present when the requirement is questioned, not merely when the interface is drawn."
      },
      {
        "id": "tuwcl2-012",
        "type": "heading",
        "content": "The problem of the demonstration",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-013",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-03.webp",
        "metadata": {
          "alt": "Diagram: demonstrate possibility, test in context, establish suitability"
        }
      },
      {
        "id": "tuwcl2-014",
        "type": "text",
        "content": "Emerging technology has a particular power to command attention. A machine performs a task that previously appeared impossible. It recognises a pattern, interprets a language or generates a convincing response. The demonstration succeeds. And the success of the demonstration can begin to shape the organisation's understanding of what is worth building."
      },
      {
        "id": "tuwcl2-015",
        "type": "text",
        "content": "*A demonstration establishes possibility. It does not establish suitability.*"
      },
      {
        "id": "tuwcl2-016",
        "type": "text",
        "content": "A technically impressive capability may introduce additional labour for the person expected to interpret its output. It may demand verification the surrounding institution has neither the time nor the means to perform. The machine may have completed its task while the human being has acquired another."
      },
      {
        "id": "tuwcl2-017",
        "type": "text",
        "content": "An organisation matures when it investigates these possibilities before the client is forced to discover them. Implementation requires युक्ति (*yukti*), reasoned means suited to the circumstances: not just whether something can be done, but whether it improves the work. [28]"
      },
      {
        "id": "tuwcl2-018",
        "type": "heading",
        "content": "A question for the schools",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-019",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-04.webp",
        "metadata": {
          "alt": "Diagram: human science, engineering and contextual research combine into consequential design practice"
        }
      },
      {
        "id": "tuwcl2-020",
        "type": "text",
        "content": "The professional needed in these environments is difficult to contain within conventional boundaries. They must understand enough technology to recognise its limitations, enough human science to appreciate cognition and circumstance, enough institutional practice to understand where authority resides and enough ethics to recognise who may carry the consequences. No individual can master all of these disciplines. The aim is to cultivate judgement about which questions require another discipline and when available knowledge is insufficient."
      },
      {
        "id": "tuwcl2-021",
        "type": "text",
        "content": "Here, some of the most valuable design work may never appear in a portfolio. An assumption questioned before it becomes a requirement. An error identified before deployment. A mechanism of accountability introduced before anyone needs to invoke it. The achievement may be the absence of a failure that would otherwise have occurred."
      },
      {
        "id": "tuwcl2-022",
        "type": "text",
        "content": "India's schools can help prepare designers for this work. Alongside conventional studios, students should encounter environments where the user cannot be recruited freely, the people commissioning a system may not experience its consequences, and the people most affected may never touch its interface. They should learn human factors, cognitive psychology, research, public administration, accessibility, systems thinking and technology ethics as disciplines capable of informing actual design decisions."
      },
      {
        "id": "tuwcl2-023",
        "type": "text",
        "content": "A student who produces a convincing interface without recognising its assumptions has learnt presentation. A student who can establish what remains unknown, why it matters and how it might be investigated has begun to learn responsibility."
      },
      {
        "id": "tuwcl2-024",
        "type": "heading",
        "content": "A profession worth entering",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-025",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-05.webp",
        "metadata": {
          "alt": "Diagram: what people can do, errors prevented, dignity preserved"
        }
      },
      {
        "id": "tuwcl2-026",
        "type": "text",
        "content": "For a young designer drawn towards public service, healthcare or national security, the emerging ecosystem offers the possibility of building a professional life around consequential work. But companies alone do not establish a mature profession. There must be pathways for acquiring domain knowledge, mentors, standards, research partnerships and recognition for work that cannot always be shown publicly."
      },
      {
        "id": "tuwcl2-027",
        "type": "text",
        "content": "This is not a culture that should consider itself morally superior to commercial design. It should understand the particular obligations arising from the environments it serves. The new builders will be defined not only by the sophistication of their intelligence or the scale of their companies, but by what their systems allow people to accomplish, the errors they prevent and the dignity they preserve."
      },
      {
        "id": "tuwcl2-028",
        "type": "text",
        "content": "What is being assembled is not merely another technology industry. It is part of the machinery through which a people will conduct its common life."
      },
      {
        "id": "tuwcl2-029",
        "type": "heading",
        "content": "VII. Holding a People Together",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl2-030",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-06.webp",
        "metadata": {
          "alt": "Many small dots gathered into one sphere, with a few scattered outside it"
        }
      },
      {
        "id": "tuwcl2-031",
        "type": "text",
        "content": "Over the coming decades, India will continue to construct an extraordinary architecture of public technology. It will speak in many languages, through voice as much as through text. It will mediate relationships between citizens and institutions, communities and resources, individuals and the rights and responsibilities of common life. For many who encounter it, there will be no meaningful alternative."
      },
      {
        "id": "tuwcl2-032",
        "type": "text",
        "content": "The question of how this architecture is designed is inseparable from a larger question: what kind of society is it intended to sustain?"
      },
      {
        "id": "tuwcl2-033",
        "type": "text",
        "content": "There is an old word in the Indian philosophical tradition that offers a way of thinking about this. लोकसंग्रह (*lokasaṅgraha*): the holding together of the world."
      },
      {
        "id": "tuwcl2-034",
        "type": "heading",
        "content": "The responsibility of action",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-035",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-07.webp",
        "metadata": {
          "alt": "Diagram: a design decision leads to an individual consequence, and then to the shared world"
        }
      },
      {
        "id": "tuwcl2-036",
        "type": "text",
        "content": "In the Bhagavad Gītā, lokasaṅgraha appears in the discussion of action and responsibility in chapter three. Krishna speaks to Arjuna of acting with regard for the maintenance and welfare of the wider world, rather than personal attainment alone. [18] Those who possess the capacity to act carry a responsibility that extends beyond themselves."
      },
      {
        "id": "tuwcl2-037",
        "type": "text",
        "content": "To design is to act upon the circumstances of another human being. It is to decide what will be available to them, what will be difficult, what will be visible, what will remain obscure. In public systems these decisions acquire collective significance. The designer may never meet those whose lives will be shaped by them. The consequences may emerge elsewhere, long after the work has been completed. Yet the relationship remains."
      },
      {
        "id": "tuwcl2-038",
        "type": "text",
        "content": "A form that allows a person to obtain an entitlement. A medical instrument that helps a professional recognise danger. An administrative process through which an error can be corrected. Individually these are modest things. Together, they constitute part of the infrastructure through which a society sustains itself."
      },
      {
        "id": "tuwcl2-039",
        "type": "text",
        "content": "A public system built well is a small act of holding a people together. A public system built carelessly is a small act of letting some of them fall."
      },
      {
        "id": "tuwcl2-040",
        "type": "heading",
        "content": "The freedom to function",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-041",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-08.webp",
        "metadata": {
          "alt": "Diagram: formal entitlement, practical means, real capability"
        }
      },
      {
        "id": "tuwcl2-042",
        "type": "text",
        "content": "The economist Amartya Sen and philosopher Martha Nussbaum, through their respective developments of the capability approach, invite us to consider wellbeing not merely in terms of resources, but in terms of what people are genuinely able to do and to be. [19–20]"
      },
      {
        "id": "tuwcl2-043",
        "type": "text",
        "content": "A person may possess a formal entitlement without the practical means to exercise it. A right to justice without the means to navigate the institutions through which justice is administered. Access to a digital service without the literacy, connectivity or assistance required to use it. Between the existence of a resource and the existence of a real freedom lies an arrangement of human and institutional circumstances. Design participates in that arrangement."
      },
      {
        "id": "tuwcl2-044",
        "type": "text",
        "content": "A government may establish an entitlement through legislation. Technology may make an application available to millions. But if the person for whom it exists cannot understand the process, establish eligibility or correct an erroneous rejection, something essential remains incomplete. The entitlement exists. The capability does not."
      },
      {
        "id": "tuwcl2-045",
        "type": "text",
        "content": "Lokasaṅgraha and the capability approach do not offer identical accounts of society or moral responsibility. Placed beside one another, however, they illuminate two dimensions of public design. One asks us to consider the wider world our actions help sustain. The other asks what that world actually enables individual human beings to accomplish."
      },
      {
        "id": "tuwcl2-046",
        "type": "text",
        "content": "The welfare of the collective must not become a justification for disregarding the dignity or agency of the individual. The holding together of a people must include the person who is difficult to accommodate, whose circumstances depart from the norm, whose objection interrupts the apparent efficiency of the system. Especially that person."
      },
      {
        "id": "tuwcl2-047",
        "type": "text",
        "content": "It is often at the margins of a system that its character becomes most visible."
      },
      {
        "id": "tuwcl2-048",
        "type": "heading",
        "content": "A city that appears and disappears",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-049",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-09.webp",
        "metadata": {
          "alt": "Conceptual illustration of a temporary riverside settlement, not a documentary depiction of a particular gathering.",
          "caption": "Conceptual illustration of a temporary riverside settlement, not a documentary depiction of a particular gathering."
        }
      },
      {
        "id": "tuwcl2-050",
        "type": "text",
        "content": "India possesses a remarkable example of collective design at extraordinary scale: the Kumbh Mela. Periodically, on the banks of sacred rivers, an immense temporary settlement comes into being. Roads, bridges, shelters, sanitation, water, electricity, healthcare and communications must be established within a limited period. For the duration of the gathering, they become the infrastructure of daily life for an enormous number of people. And then much of the settlement disappears."
      },
      {
        "id": "tuwcl2-051",
        "type": "text",
        "content": "Harvard Graduate School of Design has studied the Kumbh as an example of temporary urbanism. [21] Its significance lies not simply in scale but in the coordination of innumerable activities, institutions and practical necessities into a common world. There is no single interface through which a pilgrim experiences the gathering. Design is distributed across the environment."
      },
      {
        "id": "tuwcl2-052",
        "type": "text",
        "content": "There is also a grave qualification. The crowd crush at Prayagraj in January 2025 reminds us of the consequences of failure in crowd safety and coordination. [22] The achievements must not obscure the failures. Scale alone is not evidence of successful design. The deeper achievement is to accommodate life at that scale while remaining attentive to the safety and dignity of each individual."
      },
      {
        "id": "tuwcl2-053",
        "type": "text",
        "content": "The Kumbh offers both inspiration and obligation. If India can conceive such an intricate temporary environment, comparable imagination can be brought to its permanent institutions; the safety lessons must travel with that imagination."
      },
      {
        "id": "tuwcl2-054",
        "type": "heading",
        "content": "The ordinary Tuesday",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-055",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-10.webp",
        "metadata": {
          "alt": "Fictional illustration of an ordinary public-service encounter.",
          "caption": "Fictional illustration of an ordinary public-service encounter."
        }
      },
      {
        "id": "tuwcl2-056",
        "type": "text",
        "content": "Dignity can become abstract through repetition. In design it is concrete: understanding what is asked of you without surrendering independence; correcting an error without being treated as its source; seeking assistance without humiliation; knowing that a decision affecting your life is not beyond explanation or challenge."
      },
      {
        "id": "tuwcl2-057",
        "type": "text",
        "content": "I take this responsibility seriously, which is not the same as solemnly. The work is too practical for solemnity. It consists of examining records, arranging information, testing prototypes and attending to details that appear insignificant until someone has to live with them. The unglamorous business of making something hold together on an ordinary Tuesday."
      },
      {
        "id": "tuwcl2-058",
        "type": "text",
        "content": "The pension arrives. The record can be corrected. The warning is understood. The officer can exercise judgement. The citizen does not have to become an expert in the machinery of the state merely to receive what the state has undertaken to provide."
      },
      {
        "id": "tuwcl2-059",
        "type": "text",
        "content": "None of these moments is particularly dramatic. That is precisely the point. In public design, करुणा (*karuṇā*), compassion, must take the form of ordinary institutional reliability. [28] The person who cannot leave should not depend upon an unusually sympathetic official or a fortunate encounter with someone willing to listen. Their dignity must not be a matter of luck."
      },
      {
        "id": "tuwcl2-060",
        "type": "heading",
        "content": "VIII. What You Do With the Knowing",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl2-061",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-11.webp",
        "metadata": {
          "alt": "A designer standing in an open doorway"
        }
      },
      {
        "id": "tuwcl2-062",
        "type": "text",
        "content": "Which is where all of this finally settles, and it settles on you."
      },
      {
        "id": "tuwcl2-063",
        "type": "text",
        "content": "If you are a designer, you now know that in some environments the mechanisms that protect the quality of a person's experience are considerably weakened. The person cannot leave. Their difficulty may remain invisible. The consequences of a decision made on their behalf may be greater than anything you will personally experience. Knowing this changes where you look, what you question, what you consider sufficient evidence, and what you are prepared to call finished. It changes, perhaps, where you choose to spend your working life."
      },
      {
        "id": "tuwcl2-064",
        "type": "heading",
        "content": "The responsibility of knowing",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-065",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-12.webp",
        "metadata": {
          "alt": "Diagram: seek knowledge, bring it into decisions, sustain the user’s voice"
        }
      },
      {
        "id": "tuwcl2-066",
        "type": "text",
        "content": "The investigator at the screen, the citizen at the counter, the clerk inside a system they never chose: each possesses knowledge the institution needs but may have no adequate means of acquiring. Seek that knowledge where it is absent. Carry it into conversations from which it has been excluded. But resist becoming its permanent interpreter. The objective is to help establish the conditions under which their own experience can influence what is built."
      },
      {
        "id": "tuwcl2-067",
        "type": "text",
        "content": "This may require questioning a requirement already approved, asking for authorised access, or challenging an assumption around which engineering effort has accumulated. None of this is particularly comfortable. But the discomfort of the designer is small beside the difficulty another human being may otherwise carry for years. Professional responsibility begins where professional convenience ceases to be an adequate justification."
      },
      {
        "id": "tuwcl2-068",
        "type": "heading",
        "content": "Beyond the artefact",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-069",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-13.webp",
        "metadata": {
          "alt": "Diagram: artefact, knowledge, standards and ownership, institutional capacity"
        }
      },
      {
        "id": "tuwcl2-070",
        "type": "text",
        "content": "A well-designed screen is worth having. But its quality remains fragile if the institution has no means of understanding why it works, recognising when it fails or sustaining its principles. An isolated achievement does not necessarily become institutional knowledge. Someone must ensure that it does."
      },
      {
        "id": "tuwcl2-071",
        "type": "text",
        "content": "There comes a point when the problem is not the interface but the absence of the conditions under which a good interface can be built. Research has not been commissioned; expertise has not been brought together; responsibility for understanding the human has not been assigned. Someone must undertake the slower work of changing those conditions."
      },
      {
        "id": "tuwcl2-072",
        "type": "text",
        "content": "This is leadership: not merely seniority or managing other designers, but establishing a responsibility within an institution that has not yet learnt to recognise it. It requires the ability to speak the languages of engineering, administration and policy without losing sight of the human who gave rise to the work. It requires patience with institutions and impatience with avoidable human suffering, and humility to recognise that the work cannot belong to one profession alone."
      },
      {
        "id": "tuwcl2-073",
        "type": "text",
        "content": "I do not believe every designer must undertake this kind of work. But the profession has an unfinished responsibility towards environments in which people possess the least power to determine the quality of what has been built for them. There are standards to be written, methods to be developed, students to be taught and professional cultures to be established. The achievement may be quiet: an institution that has learnt to listen, a system that acknowledges error, a citizen who receives what they are owed without having to plead for it. These are achievements worthy of a life's work."
      },
      {
        "id": "tuwcl2-074",
        "type": "heading",
        "content": "The seven principles of consequential design",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-075",
        "type": "text",
        "content": "If the argument is to become something more than concern, it must offer principles through which that concern can inform practice. What follows is not a methodology tied to a particular institution or technology, but a set of foundational commitments for those who design systems upon which people must depend."
      },
      {
        "id": "tuwcl2-076",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-14.webp",
        "metadata": {
          "alt": "The seven principles of consequential design: captivity creates obligation; consequence demands rigour; voice must be designed; bend the machine, not the human; the human extends beyond the interface; capability must be accompanied by accountability; design must outlive the designer",
          "caption": "Seven complementary commitments, not sequential stages."
        }
      },
      {
        "id": "tuwcl2-077",
        "type": "heading",
        "content": "I. Captivity creates obligation.",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-078",
        "type": "text",
        "content": "Every human being deserves a fundamental standard of care. Where a person cannot meaningfully leave a system, those responsible for it acquire an additional obligation. The absence of choice must never become permission for indifference. Where competition cannot correct failure, responsibility must be embedded within the institution."
      },
      {
        "id": "tuwcl2-079",
        "type": "heading",
        "content": "II. Consequence demands rigour.",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-080",
        "type": "text",
        "content": "Standards of evidence, research, validation and care must be proportionate to the consequences of failure. Where decisions affect liberty, livelihood, safety or dignity, assumptions must be examined and uncertainty acknowledged. The greater the consequence of being wrong, the greater the responsibility to establish why we believe we are right."
      },
      {
        "id": "tuwcl2-081",
        "type": "heading",
        "content": "III. Voice must be designed.",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-082",
        "type": "text",
        "content": "Where exit is unavailable, the ability to influence and challenge the system becomes particularly important. Build mechanisms through which difficulties can be expressed, recognised and corrected. Voice must be an enduring property of the institution, not a temporary courtesy extended by the designer."
      },
      {
        "id": "tuwcl2-083",
        "type": "heading",
        "content": "IV. Bend the machine, not the human.",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-084",
        "type": "text",
        "content": "Technology must be shaped around the realities of human cognition, capability and circumstance. Training and discipline must not become permanent substitutes for responsible design. The human is not the last component to be accommodated but a foundational part of the specification."
      },
      {
        "id": "tuwcl2-085",
        "type": "heading",
        "content": "V. The human extends beyond the interface.",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-086",
        "type": "text",
        "content": "The person operating a system is not the only person affected. Beyond the investigator stands the person being investigated; beyond the clerk, the citizen; beyond the medical professional, the patient. Draw the boundary of design responsibility around the consequences of the system, not merely around the people who interact with it."
      },
      {
        "id": "tuwcl2-087",
        "type": "heading",
        "content": "VI. Capability must be accompanied by accountability.",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-088",
        "type": "text",
        "content": "The ability to do something does not establish the justification for doing it. A system that increases institutional power must preserve the means by which that power can be understood, examined, challenged and corrected. Design must help make the exercise of power responsible, not simply more effective."
      },
      {
        "id": "tuwcl2-089",
        "type": "heading",
        "content": "VII. Design must outlive the designer.",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-090",
        "type": "text",
        "content": "Knowledge must become institutional knowledge. Good practice must become standards. Research must become an enduring responsibility. The capacity to recognise and correct failure must survive changes in personnel, leadership and technology. The designer's finest contribution may be not the thing they leave behind, but the capacity they leave behind in others."
      },
      {
        "id": "tuwcl2-091",
        "type": "heading",
        "content": "The room",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-092",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-15.webp",
        "metadata": {
          "alt": "Fictional editorial illustration: learning the work beside the person who cannot leave.",
          "caption": "Fictional editorial illustration: learning the work beside the person who cannot leave."
        }
      },
      {
        "id": "tuwcl2-093",
        "type": "text",
        "content": "Return, for a moment, to the investigator with whom we began. The hour is late. The work will not keep until morning. The screen before him is still the one he has been given. He cannot choose another."
      },
      {
        "id": "tuwcl2-094",
        "type": "text",
        "content": "He may never know the names of those who built it. He may never meet the designer who questioned an assumption, made an uncertainty visible or ensured that an error could be corrected. He does not need to. What he needs is an instrument worthy of the responsibility he carries, within an institution capable of recognising when it fails him. And beyond him are other human beings whose lives may be affected by the quality of that work."
      },
      {
        "id": "tuwcl2-095",
        "type": "text",
        "content": "That is the obligation. The work is unfinished, and that is the hopeful part."
      },
      {
        "id": "tuwcl2-096",
        "type": "text",
        "content": "So find the room with no designer in it. Sit beside the person who cannot leave. Learn the work before you redraw the screen. Then build the standards and train the people, so that the next room does not have to wait for you."
      },
      {
        "id": "tuwcl2-097",
        "type": "heading",
        "content": "The Brief — The Undertrial No One Is Tracking",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl2-098",
        "type": "text",
        "content": "*Maharashtra, India · An eight-week studio in consequential design*"
      },
      {
        "id": "tuwcl2-099",
        "type": "text",
        "content": "A person can disappear from the attention of an institution without ever disappearing from its records. Their name exists. Their case number exists. Somewhere there is a record of their last hearing and their period in custody. Yet no single person may possess a complete understanding of the circumstances requiring action. The information exists; institutional understanding does not necessarily exist."
      },
      {
        "id": "tuwcl2-100",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-16.webp",
        "metadata": {
          "alt": "Fictional editorial illustration of a legal-aid conversation; not a depiction of an identified person or actual office.",
          "caption": "Fictional editorial illustration of a legal-aid conversation; not a depiction of an identified person or actual office."
        }
      },
      {
        "id": "tuwcl2-101",
        "type": "heading",
        "content": "The situation",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-102",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-17.webp",
        "metadata": {
          "alt": "Diagram: distributed records, incomplete understanding, circumstances warrant review"
        }
      },
      {
        "id": "tuwcl2-103",
        "type": "text",
        "content": "The National Crime Records Bureau reports that Maharashtra's prison occupancy rate was 143.9% on 31 December 2024. [23] The Indian criminal justice system depends upon coordination between police, courts, prison administrations and legal services. Existing Under Trial Review Committees (UTRCs), and legal provisions including section 479 of the Bharatiya Nagarik Suraksha Sanhita, 2023, provide mechanisms through which qualifying cases can be reviewed. [24–26] Their application involves legal conditions and exceptions; a digital tool must never presume to decide entitlement to release."
      },
      {
        "id": "tuwcl2-104",
        "type": "text",
        "content": "Imagine an undertrial in Yerawada Central Prison, Pune, whose continued detention warrants professional review. Their family does not know such review may be possible. Their lawyer has incomplete information. Records are distributed across institutions. The person cannot independently assemble those records or simply choose another system. Their liberty may depend upon someone recognising the circumstances that warrant attention. This is an illustrative scenario, not an identified person or a finding about Yerawada."
      },
      {
        "id": "tuwcl2-105",
        "type": "heading",
        "content": "The design question",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-106",
        "type": "text",
        "content": "How might authorised legal professionals and relevant institutions identify undertrials whose circumstances warrant legal review, understand what action is required and ensure information reaches those capable of acting? How might undertrials and authorised family members meaningfully understand the process without compromising privacy, dignity or legal interests?"
      },
      {
        "id": "tuwcl2-107",
        "type": "text",
        "content": "Begin by reconstructing the journey through arrest, remand, detention, representation, hearings, legal review and lawful disposition. Examine who creates each record, who can access it, who can act and how errors are corrected. Identify where responsibility becomes unclear or information fails to travel. Do not assume the solution is an application."
      },
      {
        "id": "tuwcl2-108",
        "type": "text",
        "content": "A possible outcome is a case-review and coordination service for authorised professionals, complementing existing UTRC processes. It could bring relevant information together, flag cases warranting review, show why a case was flagged and identify the person responsible for the next action. A complementary service could help undertrials and authorised families understand status and available assistance. The system must support legal judgement, not replace it. It must distinguish verified records from incomplete ones, possible eligibility from confirmed eligibility and a flag from an authorised decision."
      },
      {
        "id": "tuwcl2-109",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-18.webp",
        "metadata": {
          "alt": "Diagram: from fragmented records to accountable review. Police, courts, prisons and legal services feed an authorised case record and flag, then qualified legal review, then an authorised next action, with status and correction channels to the undertrial and authorised family",
          "caption": "Proposed teaching prototype; a flag requests review and is not a legal determination or release decision."
        }
      },
      {
        "id": "tuwcl2-110",
        "type": "heading",
        "content": "The eight-week studio",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-111",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-19.webp",
        "metadata": {
          "alt": "Diagram of the eight-week studio: weeks 1–2 map, weeks 3–4 research, weeks 5–6 design, weeks 7–8 validate"
        }
      },
      {
        "id": "tuwcl2-112",
        "type": "heading",
        "content": "Weeks 1–2 · Reconstruct the system",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-113",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-20.webp",
        "metadata": {
          "alt": "Diagram: legal context, case journey, responsibilities"
        }
      },
      {
        "id": "tuwcl2-114",
        "type": "text",
        "content": "With legal experts, study applicable statutory provisions, judicial processes and existing review mechanisms. Map a fictional or appropriately anonymised person's journey, records, institutions, dependencies and responsibilities."
      },
      {
        "id": "tuwcl2-115",
        "type": "heading",
        "content": "Weeks 3–4 · Understand the human environment",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-116",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-21.webp",
        "metadata": {
          "alt": "Diagram: permitted engagement, actual work, evidence limits"
        }
      },
      {
        "id": "tuwcl2-117",
        "type": "text",
        "content": "Speak with legal-aid lawyers and researchers; engage prison staff and affected people only under appropriate permissions and ethically approved safeguards. Examine actual work, recognise research limitations and distinguish observed, reported, established, inferred and unknown information."
      },
      {
        "id": "tuwcl2-118",
        "type": "heading",
        "content": "Weeks 5–6 · Design the intervention",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-119",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-22.webp",
        "metadata": {
          "alt": "Diagram: verified records, authority and access, correction and escalation"
        }
      },
      {
        "id": "tuwcl2-120",
        "type": "text",
        "content": "Construct a service architecture: verified information, responsibilities, permissions, escalation and correction. Prototype interfaces and accessible non-digital alternatives. Ensure role-based access and preserve legal professionals' authority."
      },
      {
        "id": "tuwcl2-121",
        "type": "heading",
        "content": "Weeks 7–8 · Validate and challenge",
        "metadata": {
          "level": 4
        }
      },
      {
        "id": "tuwcl2-122",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-23.webp",
        "metadata": {
          "alt": "Diagram: fictional cases, missed or wrong flags, professional review"
        }
      },
      {
        "id": "tuwcl2-123",
        "type": "text",
        "content": "Test with qualified lawyers using fictional cases, including incomplete or contradictory records, exceptions and complex situations. Measure whether relevant cases are identified, reasons understood and appropriate next actions assigned. Test what happens when the system is wrong; document missed flags, erroneous flags, correction pathways and limits before deployment."
      },
      {
        "id": "tuwcl2-124",
        "type": "heading",
        "content": "What success means",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-125",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-24.webp",
        "metadata": {
          "alt": "Diagram: accurate identification, explainability, contestability, privacy and dignity"
        }
      },
      {
        "id": "tuwcl2-126",
        "type": "text",
        "content": "Success is not the sophistication of the prototype or number of cases processed. Can professionals recognise relevant cases accurately and explain why? Can missing information be identified? Can the affected person understand and challenge an error? Can the institution act without introducing new risks?"
      },
      {
        "id": "tuwcl2-127",
        "type": "text",
        "content": "Potential partners to approach include Maharashtra State Legal Services Authority, District Legal Services Authority Pune, the Yerawada prison administration, criminal justice research organisations, university legal-aid clinics and practising lawyers. [27] These are proposed collaborators, not confirmed participants."
      },
      {
        "id": "tuwcl2-128",
        "type": "text",
        "content": "Students must not use identifiable prisoner records without authorisation. Research requires particular care with consent, confidentiality and vulnerability. The prototype must not make binding determinations about bail, release or detention; its legal logic must be reviewed by qualified professionals. Evaluate both missed and incorrect flags. Dignity must remain a condition of the design, not a variable traded against efficiency."
      },
      {
        "id": "tuwcl2-129",
        "type": "heading",
        "content": "Applying the seven principles",
        "metadata": {
          "level": 3
        }
      },
      {
        "id": "tuwcl2-130",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-25.webp",
        "metadata": {
          "alt": "Diagram: the seven principles shape design decisions, which shape the human outcome"
        }
      },
      {
        "id": "tuwcl2-131",
        "type": "image",
        "content": "/blog/the-user-who-cannot-leave-part-2/fig-26.webp",
        "metadata": {
          "alt": "Table: applying the seven principles in the studio. Captivity: prioritise the undertrial’s rights and circumstances. Consequence: validate legal logic and record accuracy. Voice: create clarification, correction and challenge routes. Human capabilities: reduce avoidable administrative and cognitive burdens. Beyond the interface: consider prisoners, families, lawyers and staff. Accountability: preserve oversight, privacy and traceability. Institutional continuity: assign ownership, maintenance and review"
        }
      },
      {
        "id": "tuwcl2-132",
        "type": "text",
        "content": "At the end of eight weeks, ask yourself something more difficult than whether you have designed a good product. Have you made it harder for a human being to disappear from the attention of an institution upon which their liberty depends? If you have, you have begun to understand what consequential design is for."
      },
      {
        "id": "tuwcl2-133",
        "type": "text",
        "content": "And if you are one of the people willing to walk into the rooms that are still half-empty, I would be glad to know you. Write to me at [vibhav.ux8@gmail.com](mailto:vibhav.ux8@gmail.com)."
      },
      {
        "id": "tuwcl2-134",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl2-135",
        "type": "text",
        "content": "*Bracketed citations retain their numbering in the complete essay. Web sources checked 18 and 19 December 2026.*"
      },
      {
        "id": "tuwcl2-136",
        "type": "text",
        "content": "[15] Sarvam AI. Sarvam Models: Speech, Text & Translation AI. Company product information; not independently audited performance. [sarvam.ai](https://www.sarvam.ai/models)"
      },
      {
        "id": "tuwcl2-137",
        "type": "text",
        "content": "[16] Pinaca Technologies. Company website: AI & cyber for national security. Company self-description. [pinacalabs.com](https://pinacalabs.com/)"
      },
      {
        "id": "tuwcl2-138",
        "type": "text",
        "content": "[17] Maru, V. (2020, 1 April). Walking the Tightrope: Balancing the Art & Science of UX Design. ZEUX Innovation. Company-authored article. [zeuxinnovation.com](https://www.zeuxinnovation.com/articles/balancing-art-science-of-ux-design/)"
      },
      {
        "id": "tuwcl2-139",
        "type": "text",
        "content": "[18] *Bhagavad Gītā*, chapter 3, especially verse 3.20 (see S. Radhakrishnan, *The Bhagavadgītā*, English translation). The interpretation in this essay is the author’s. [bhagavadgitausa.com](https://www.bhagavadgitausa.com/BhagavadgitaByRadhakrishnan.pdf)"
      },
      {
        "id": "tuwcl2-140",
        "type": "text",
        "content": "[19] Robeyns, I., & Byskov, M. F. The Capability Approach. *Stanford Encyclopedia of Philosophy*, substantive revision 17 April 2025. See also Sen, A. (1999). *Development as Freedom*. Oxford University Press. [plato.stanford.edu](https://plato.stanford.edu/entries/capability-approach/)"
      },
      {
        "id": "tuwcl2-141",
        "type": "text",
        "content": "[20] Nussbaum, M. C. (2011). *Creating Capabilities: The Human Development Approach*. Belknap Press of Harvard University Press. [doi.org](https://doi.org/10.4159/harvard.9780674061200)"
      },
      {
        "id": "tuwcl2-142",
        "type": "text",
        "content": "[21] Harvard Graduate School of Design. Kumbh Mela (research project on the pop-up megacity). [gsd.harvard.edu](https://www.gsd.harvard.edu/project/kumbh-mela/)"
      },
      {
        "id": "tuwcl2-143",
        "type": "text",
        "content": "[22] National Institute of Disaster Management, Ministry of Home Affairs. *India Disaster Report 2025*, section 7: Prayagraj Kumbh Stampede. [nidm.mha.gov.in](https://nidm.mha.gov.in/PDF/pubs/India%20Disaster%20Report%202025.pdf)"
      },
      {
        "id": "tuwcl2-144",
        "type": "text",
        "content": "[23] National Crime Records Bureau. *Prison Statistics India 2024*, chapter 1, chart 1.4 (occupancy rates as at 31 December 2024). [ncrb.mha.gov.in](https://www.ncrb.mha.gov.in/uploads/files/Chapter1-2024.pdf)"
      },
      {
        "id": "tuwcl2-145",
        "type": "text",
        "content": "[24] Government of India. Bharatiya Nagarik Suraksha Sanhita, 2023, Act 46 of 2023, section 479. India Code. [indiacode.nic.in](https://www.indiacode.nic.in/bitstream/123456789/20099/1/eng.pdf)"
      },
      {
        "id": "tuwcl2-146",
        "type": "text",
        "content": "[25] Supreme Court of India. In Re: Inhuman Conditions in 1382 Prisons, W.P. (C) 406/2013, order dated 19 November 2024. [api.sci.gov.in](https://api.sci.gov.in/supremecourt/2013/18545/18545_2013_4_10_57306_Order_19-Nov-2024.pdf)"
      },
      {
        "id": "tuwcl2-147",
        "type": "text",
        "content": "[26] National Legal Services Authority. Under Trial Prisoner Report (UTRC reports); NALSA standard operating procedures listed by Tamil Nadu State Legal Services Authority. [nalsa.gov.in](https://nalsa.gov.in/under-trial-prisoner-report/) · [tamilnadu.nalsa.gov.in](https://tamilnadu.nalsa.gov.in/notifications/)"
      },
      {
        "id": "tuwcl2-148",
        "type": "text",
        "content": "[27] Maharashtra State Legal Services Authority. Pune District Legal Services Authority contact directory. [legalservices.maharashtra.gov.in](https://legalservices.maharashtra.gov.in/whoswho/pune/)"
      },
      {
        "id": "tuwcl2-149",
        "type": "text",
        "content": "[28] Monier-Williams, M. (1899). *A Sanskrit–English Dictionary*. Digital edition hosted by the University of Hyderabad. Dictionary entries: [pramāṇa](https://sanskrit.uohyd.ac.in/SKT/MW/169.html) · [viveka](https://sanskrit.uohyd.ac.in/SKT/MW/242.html) · [yukti](https://sanskrit.uohyd.ac.in/SKT/MW/212.html) · [karuṇā](https://sanskrit.uohyd.ac.in/SKT/MW/58.html)"
      }
    ]
  },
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
        "content": "Which decisions are supported by direct evidence? Which are grounded in human-factors research? Which depend upon expert testimony? Which remain hypotheses? This is a question of प्रमाण (*pramāṇa*), the grounds of valid knowledge. [15] A design decision must carry an account of its evidentiary basis and the validation it still requires."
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
        "content": "The Therac-25 radiation-therapy accidents of the 1980s exposed interacting failures in software, safety assurance, feedback and organisational response. [5] Operators were placed in circumstances where the information available to them did not adequately communicate the danger to patients. The person operating the machine was a bound user. So was the person lying beneath it."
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
        "content": "A nation may possess sophisticated technology and still struggle to translate that sophistication into dependable capability. Between what a machine can technically do and what an institution can accomplish stands an architecture of human understanding, judgement and coordination. In the age of artificial intelligence, this calls for विवेक (*viveka*), discernment: distinguishing a generated recommendation from sound judgement, and what can be automated from what ought to be. [15]"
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
        "content": "These are not peripheral considerations. They are part of the specification. The same holds inside the state: equipment, training, staffing and institutional relationships influence what a system can reasonably demand of its operators. India must combine international scientific knowledge with the contextual understanding that sustained engagement with its own people and institutions can produce."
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
        "type": "text",
        "content": "**Continue reading:** [Part 2: Towards a philosophy and practice of consequential design](/blog/the-user-who-cannot-leave-part-2)"
      },
      {
        "id": "tuwcl-151",
        "type": "heading",
        "content": "References",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "tuwcl-152",
        "type": "text",
        "content": "*Web sources checked 18 and 19 December 2026.*"
      },
      {
        "id": "tuwcl-153",
        "type": "text",
        "content": "[1] Hirschman, A. O. (1970). *Exit, Voice, and Loyalty: Responses to Decline in Firms, Organizations, and States*. Harvard University Press. [ndlsearch.ndl.go.jp](https://ndlsearch.ndl.go.jp/en/books/R100000002-I000006216440)"
      },
      {
        "id": "tuwcl-154",
        "type": "text",
        "content": "[2] Bates and Others v Post Office Ltd (No. 6: Horizon Issues), [2019] EWHC 3408 (QB), 16 December 2019. High Court of Justice. [judiciary.uk](https://www.judiciary.uk/judgments/bates-others-v-post-office/)"
      },
      {
        "id": "tuwcl-155",
        "type": "text",
        "content": "[3] Civil Aviation Safety Authority (Australia). *Safety Behaviours: Human Factors for Pilots*, 2nd ed., booklet 9: Human Information Processing. [casa.gov.au](https://www.casa.gov.au/sites/default/files/2021-06/safety-behaviours-human-factor-for-pilots-9-human-information-processing.pdf)"
      },
      {
        "id": "tuwcl-156",
        "type": "text",
        "content": "[4] Fitts, P. M., & Jones, R. E. (1947). *Analysis of Factors Contributing to 460 “Pilot-Error” Experiences in Operating Aircraft Controls*. Army Air Forces Headquarters, Air Materiel Command, Engineering Division. [books.google.com](https://books.google.com/books/about/Analysis_of_Factors_Contributing_to_460.html?id=XjgrygAACAAJ)"
      },
      {
        "id": "tuwcl-157",
        "type": "text",
        "content": "[5] Leveson, N. G., & Turner, C. S. (1993). An Investigation of the Therac-25 Accidents. *Computer*, 26(7), 18–41. DOI: 10.1109/MC.1993.274940. [cse.msu.edu](https://cse.msu.edu/~cse470/Public/Handouts/Therac/Therac_1.html)"
      },
      {
        "id": "tuwcl-158",
        "type": "text",
        "content": "[6] U.S. House Committee on Transportation and Infrastructure (2020). *The Design, Development & Certification of the Boeing 737 MAX: Final Committee Report*. September 2020. [democrats-transportation.house.gov](https://democrats-transportation.house.gov/imo/media/doc/final_boeing_737_max_report1.pdf)"
      },
      {
        "id": "tuwcl-159",
        "type": "text",
        "content": "[7] Conant, J. M. (2014, 9 May). MANPRINT Program Integrates Human Element. U.S. Army. [army.mil](https://www.army.mil/article/125592/MANPRINT_program_integrates_human_element/)"
      },
      {
        "id": "tuwcl-160",
        "type": "text",
        "content": "[8] UK Ministry of Defence (2024). *JSP 912: Human Factors Integration for Defence Systems*, Part 2, v3.0. [assets.publishing.service.gov.uk](https://assets.publishing.service.gov.uk/media/6634dcae1834d96a0aa6d0da/JSP_912_Part_2_V3.0.pdf)"
      },
      {
        "id": "tuwcl-161",
        "type": "text",
        "content": "[9] National Informatics Centre. *Guidelines for Indian Government Websites and Apps (GIGW 3.0)*, introduction. [guidelines.india.gov.in](https://guidelines.india.gov.in/introduction/)"
      },
      {
        "id": "tuwcl-162",
        "type": "text",
        "content": "[10] National e-Governance Division (2024, 31 July). Digital Service Standard. [negd.gov.in](https://negd.gov.in/initiatives/digital-service-standard/)"
      },
      {
        "id": "tuwcl-163",
        "type": "text",
        "content": "[11] Ministry of Electronics and Information Technology. About UX4G. [ux4g.gov.in](https://www.ux4g.gov.in/get-started/about-ux4g)"
      },
      {
        "id": "tuwcl-164",
        "type": "text",
        "content": "[12] Ministry of Defence, Government of India (2022, 8 August). Indian Army Signs a MoU with Drone Federation of India (description of Army Design Bureau remit). Press Information Bureau. [pib.gov.in](https://www.pib.gov.in/PressReleasePage.aspx?PRID=1849959&lang=2&reg=48)"
      },
      {
        "id": "tuwcl-165",
        "type": "text",
        "content": "[13] Innovations for Defence Excellence. About iDEX. [idex.gov.in](https://www.idex.gov.in/idex)"
      },
      {
        "id": "tuwcl-166",
        "type": "text",
        "content": "[14] IIT Kanpur. Human-Centred Design for Defence specialisation; and (2026, 11 September), IIT Kanpur and DRDO Conduct Training Program on Human-Machine Interaction Design for Defence Systems. [specialisation](https://www.iitk.ac.in/design/hcd-def) · [training programme](https://www.iitk.ac.in/training-program-on-hmi-design-for-defence-systems)"
      },
      {
        "id": "tuwcl-167",
        "type": "text",
        "content": "[15] Monier-Williams, M. (1899). *A Sanskrit–English Dictionary*. Digital edition hosted by the University of Hyderabad. Dictionary entries: [pramāṇa](https://sanskrit.uohyd.ac.in/SKT/MW/169.html) · [viveka](https://sanskrit.uohyd.ac.in/SKT/MW/242.html) · [yukti](https://sanskrit.uohyd.ac.in/SKT/MW/212.html) · [karuṇā](https://sanskrit.uohyd.ac.in/SKT/MW/58.html)"
      }
    ]
  }
];
