import type { CMSStore } from '../lib/cms';

export interface BlogPost {
  id: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  tags: string[];
  category: string;
  slug: string;
  image: string;
  content?: ContentBlock[];
  published?: boolean;
}

export interface ContentBlock {
  id: string;
  type: 'text' | 'heading' | 'image' | 'audio' | 'video';
  content: string;
  metadata?: {
    level?: number;
    caption?: string;
    alt?: string;
  };
}

// Essays, published December 2026. Full text lives in each post's content blocks.
export const blogPosts: BlogPost[] = [
  {
    "id": "essay-019",
    "title": "Vāda, Not Vitaṇḍā",
    "excerpt": "On the critique room, a structured review framework, and an old Indian grammar for arguing in good faith.",
    "date": "December 10, 2026",
    "readTime": "6 min read",
    "tags": [
      "Critique",
      "Pedagogy",
      "Nyāya"
    ],
    "category": "Teaching",
    "slug": "vada-not-vitanda",
    "image": "/blog/cover019.png",
    "content": [
      {
        "id": "019-0",
        "type": "heading",
        "content": "I · The Crit That Changes Nothing",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "019-1",
        "type": "text",
        "content": "Every designer has sat through it. A piece of work goes up on a wall or a screen. People look at it for a while. Then the comments begin, and they are sharp, confident and varied. Someone dislikes the colour. Someone would have approached the problem completely differently. Someone finds a flaw and dwells on it with visible satisfaction. The most senior person in the room speaks last, and the room agrees."
      },
      {
        "id": "019-2",
        "type": "text",
        "content": "Everyone leaves feeling they contributed. The designer leaves with a list of opinions, some contradictory, few connected to what the work was trying to do. A week later the work has changed, but not necessarily improved. Some months later, in development, the problems that nobody named in the room turn up anyway, and have to be fixed at far greater cost."
      },
      {
        "id": "019-3",
        "type": "text",
        "content": "This is the most common way design critique fails, and it is a failure of structure, not of intelligence. The people in the room are usually talented. The room simply has no rules for turning talent into better work."
      },
      {
        "id": "019-4",
        "type": "heading",
        "content": "II · What Goes Wrong",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "019-5",
        "type": "text",
        "content": "When I led the central design team at Pinaca Technologies, working on cybersecurity and investigative platforms across several products, I saw how expensive unstructured review could be. Problems that could have been caught in a design review were instead caught in development, or in testing, or by users. Each stage later costs more to fix than the one before."
      },
      {
        "id": "019-6",
        "type": "text",
        "content": "The causes were familiar ones. Taste was presented as truth, so that a preference sounded like a finding. The loudest or most senior voice tended to settle questions that evidence should have settled. Comments were not tied to the goals of the work, so they could not be weighed against one another. And decisions made in the room were not recorded, so the same arguments returned in the next review as though for the first time."
      },
      {
        "id": "019-7",
        "type": "text",
        "content": "None of these is a failure of individuals. They are what happens when a room has no shared grammar for disagreement."
      },
      {
        "id": "019-8",
        "type": "heading",
        "content": "III · A Structure for Disagreement",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "019-9",
        "type": "text",
        "content": "So we built one. I designed a structured critique and UX review framework that was adopted across three products, and it reduced development rework by about thirty percent."
      },
      {
        "id": "019-10",
        "type": "text",
        "content": "The structure was not complicated, and that was part of its strength. In essence, it rested on four habits. Reviews began with the work's intent: what problem is this solving, for whom, and how will we know it is working? Only then did critique begin, and every comment had to connect back to that intent. Feedback was separated into kinds, so that a usability risk, a consistency issue with the design system and a matter of taste were not treated as equal. Evidence was asked for where it existed, and named as missing where it did not. And every review ended with recorded decisions: what will change, what will not, and why."
      },
      {
        "id": "019-11",
        "type": "text",
        "content": "That last step did more than any other. A recorded decision ends an argument. It also creates a memory, so that the team can see how its thinking developed and new members can understand not only what was decided, but the reasoning behind it."
      },
      {
        "id": "019-12",
        "type": "text",
        "content": "It is worth saying what the framework was not. It was not a way of making critique gentler. Some of the most useful reviews were the most uncomfortable, because they named a problem clearly and early. Structure did not soften disagreement; it pointed disagreement at the work rather than at the person, and it made sure that a hard truth, once spoken, led to a decision rather than a bruise. Teams that fear critique usually fear its randomness, not its rigour. Remove the randomness and people begin to ask for review rather than avoid it."
      },
      {
        "id": "019-13",
        "type": "heading",
        "content": "IV · An Older Grammar",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "019-14",
        "type": "text",
        "content": "Long before design reviews existed, the Indian philosophical tradition thought carefully about how people should argue. The Nyāya school, which developed one of the world's most rigorous traditions of logic and debate, distinguished between different kinds of discussion, and the distinction is useful in any critique room."
      },
      {
        "id": "019-15",
        "type": "text",
        "content": "Vāda (वाद) is discussion in good faith, in which both parties seek the truth together and either is willing to be persuaded. Jalpa (जल्प) is argument aimed at winning, in which a person defends their position by whatever means work, including tricks of rhetoric. Vitaṇḍā (वितण्डा) is pure destruction: attacking the other's position without offering any position of one's own."
      },
      {
        "id": "019-16",
        "type": "text",
        "content": "Read those three definitions and then recall the last crit you attended. Most design critique slides, without anyone intending it, from vāda toward the other two. The person defending a design argues to win. The critic who finds only flaws, offering nothing in return, is practising vitaṇḍā, however clever the observations. A good critique framework is simply a set of rules for holding a room to vāda: shared intent, evidence over assertion, a willingness to be persuaded, and a common goal of better work."
      },
      {
        "id": "019-17",
        "type": "text",
        "content": "There is a lesson in the tradition's framing that I find especially useful. Vāda was not considered a soft or lesser form of debate. It was regarded as the highest, precisely because it demanded the most of the participants: knowledge, honesty, and the discipline to concede a point when the other side was right. Good design critique asks the same. It is harder than tearing work down and harder than defending it at all costs, which is exactly why it has to be designed and practised rather than assumed."
      },
      {
        "id": "019-18",
        "type": "heading",
        "content": "V · Mentoring Through Critique",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "019-19",
        "type": "text",
        "content": "At Pinaca I mentored six designers, largely through regular critique, shared documentation standards and review of live work. What I learned from that is that critique is the main channel through which a design culture is passed on."
      },
      {
        "id": "019-20",
        "type": "text",
        "content": "A junior designer learns what a team values not from its mission statement, but from what gets praised and what gets questioned in review. If reviews reward polish, they learn polish. If reviews ask about the user's worst day, they learn to think about the user's worst day. The structure of the critique is, quietly, the curriculum."
      },
      {
        "id": "019-21",
        "type": "text",
        "content": "That is also why a good mentor becomes gradually less needed. The aim of structured critique is not to keep the designer dependent on a senior reviewer, but to give them the questions so thoroughly that they begin asking them of their own work before anyone else does. When a junior designer starts running the review, the mentoring has worked."
      },
      {
        "id": "019-22",
        "type": "text",
        "content": "Critique also scales a design system in a way documentation alone cannot. A design system across several products is only as consistent as the judgements made every day by the people using it. Documentation says what the components are. Review is where a team learns when to use them, when to bend them, and when a new pattern is genuinely needed. In that sense, a structured critique practice is part of the design system itself: the human layer that keeps the shared language alive."
      },
      {
        "id": "019-23",
        "type": "heading",
        "content": "VI · Teaching Critique as a Skill",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "019-24",
        "type": "text",
        "content": "In design education, critique is often treated as something done to students. The jury reviews; the student receives. I think critique is better taught as a skill students practise in both directions: giving it as well as receiving it, and learning the difference between vāda and its imitations."
      },
      {
        "id": "019-25",
        "type": "text",
        "content": "A student who can give good critique has learned to read work against its intent, to separate evidence from taste, and to offer an alternative rather than only a flaw. A student who can receive it has learned to hear criticism of the work without hearing it as criticism of themselves. Both skills will matter in every studio, team and institution they join, and both are learnable."
      },
      {
        "id": "019-26",
        "type": "text",
        "content": "The best critique room I can imagine is one in which the most junior person feels able to say that the senior designer's work does not meet its own intent, and is thanked for it. That room is not built by goodwill alone. It is built by structure, held patiently until it becomes culture. The tradition named that kind of conversation a long time ago. It is vāda, and it is worth teaching by name."
      }
    ]
  },
  {
    "id": "essay-014",
    "title": "A Space Is a Curriculum",
    "excerpt": "On a rooftop for children in Hyderabad, a field programme in Karnataka, and the learning that happens where no teacher is speaking.",
    "date": "December 10, 2026",
    "readTime": "6 min read",
    "tags": [
      "Learning spaces",
      "Kuteeram",
      "Pedagogy"
    ],
    "category": "Teaching",
    "slug": "a-space-is-a-curriculum",
    "image": "/blog/cover014.png",
    "content": [
      {
        "id": "014-0",
        "type": "heading",
        "content": "I · The Rooftop",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "014-1",
        "type": "text",
        "content": "Some years ago I designed a play and learning space for children on a rooftop at Bhanumati Neelayam, in Erragadda, Hyderabad. The brief was modest: make a rooftop into a place where children could play and learn. What I took away from it was not modest at all."
      },
      {
        "id": "014-2",
        "type": "text",
        "content": "I learned that the space itself teaches. Where a child can climb, where children can gather, what they are allowed to touch and move and rearrange: every one of these is a statement about what is possible, and children read such statements faster and more accurately than any adult. A low wall says sit here. A step says climb. A corner with loose objects says make something. A bare, open floor says run, whether or not the adults intended it to."
      },
      {
        "id": "014-3",
        "type": "text",
        "content": "None of that is written on a board. It is written into the place. The design was a lesson even when no teacher was speaking, and it went on teaching long after I had left."
      },
      {
        "id": "014-4",
        "type": "heading",
        "content": "II · Rooms Have Opinions",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "014-5",
        "type": "text",
        "content": "Every learning space has an opinion about learning, whether its designer knew it or not. The lecture hall says that knowledge flows one way, from a raised front to rows that face it. The examination hall says that learning is solitary and watched. The corridor says that the interesting part happens somewhere else."
      },
      {
        "id": "014-6",
        "type": "text",
        "content": "Design education has always known this better than most disciplines, because the studio is itself an argument made in furniture. Long tables, shared walls, work pinned up where everyone can see it, a culture of walking over to look at what a neighbour is doing: the studio says that learning is visible, shared and made with the hands. Many of us who trained at NID could describe its pedagogy simply by describing its rooms."
      },
      {
        "id": "014-7",
        "type": "text",
        "content": "Children make the lesson unusually clear, because they have not yet learned to ignore a room. An adult walks into a badly designed classroom and adapts, sitting where they are told, tolerating the glare, pretending the corner is not dead space. A child simply responds to what the space offers. If it offers nothing, they become restless. If it offers too much, they scatter. If it offers the right things in the right places, they settle into play that looks, from the outside, almost organised. Designing for children is one of the most honest briefs a designer can have, because the feedback is immediate and impossible to argue with."
      },
      {
        "id": "014-8",
        "type": "text",
        "content": "That honesty is worth carrying into every learning space, including the ones built for adults. A design school that wants students to collaborate, to make, to fail in public and recover, has to build rooms that say so, and has to notice when its rooms are saying something else."
      },
      {
        "id": "014-9",
        "type": "text",
        "content": "But the studio is still a room, and a room has walls. What happens when the walls are taken away entirely and the site itself becomes the classroom?"
      },
      {
        "id": "014-10",
        "type": "heading",
        "content": "III · From Rooftop to Field",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "014-11",
        "type": "text",
        "content": "That question is at the centre of the work I am doing now at Kuteeram, a rural regeneration estate in Kalaburagi district, Karnataka, which is also the field campus of the Svadharma Design Programme."
      },
      {
        "id": "014-12",
        "type": "text",
        "content": "The first pilot is a field internship on rural ecology and sustainable living. I designed it around five tracks: ecotourism and visitor experience, agroforestry, vernacular architecture, rural livelihoods, and documentation and storytelling. Each track exists because the site makes it possible and, in a sense, demands it. There is a forest to tend, a building rising in laterite and stone, visitors to receive, a local economy to understand, and a life to record."
      },
      {
        "id": "014-13",
        "type": "text",
        "content": "What links the five is a single principle. Nobody learns these things from a description. You learn vernacular architecture by standing beside a mason while a wall goes up. You learn agroforestry with soil on your hands. You learn visitor experience by receiving visitors. You learn documentation by deciding, every day, what is worth recording and why."
      },
      {
        "id": "014-14",
        "type": "heading",
        "content": "IV · Designing the Programme Is Design",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "014-15",
        "type": "text",
        "content": "It is tempting to treat a programme like this as administration: write a notice, collect applications, fill seats. I have come to see it as design in every sense I would use the word."
      },
      {
        "id": "014-16",
        "type": "text",
        "content": "The call itself is an interface. It decides who sees themselves in it and who does not, what kind of person applies and what they expect when they arrive. The tracks are an information architecture for a place. The shortlisting process is a set of decisions about what to value: a polished portfolio, or curiosity and stamina; prior skill, or the temperament to learn in difficult conditions. Each choice shapes the group that will arrive, and the group shapes everything after."
      },
      {
        "id": "014-17",
        "type": "text",
        "content": "There is a further design question in how the tracks meet. A field programme that runs five separate courses on one site has missed its own advantage. The forest affects the visitor experience; the building affects the livelihoods of the people who build it; the documentation track sees all of it and gives it back to the others as a record. Designing the points where the tracks cross, shared walks, joint critiques, a common account of the season, is where a programme like this becomes more than the sum of its parts."
      },
      {
        "id": "014-18",
        "type": "text",
        "content": "I wrote the call, set up the application and shortlisting, and the first interns are being recruited now. I mention the stage plainly because it matters. This is a pilot. Its value lies precisely in what it will teach us about how to run the next one, the same logic as the model cottage that is being built on the same site."
      },
      {
        "id": "014-19",
        "type": "heading",
        "content": "V · The Rigour Problem",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "014-20",
        "type": "text",
        "content": "The strongest objection to field learning comes from inside the studio tradition itself, and I take it seriously. Field work is messy. It resists assessment. Outcomes vary from student to student and from week to week. Weather, people and circumstance intervene. A studio brief can be marked against a rubric; a season in a forest cannot, or not easily."
      },
      {
        "id": "014-21",
        "type": "text",
        "content": "All of this is true, and none of it is a reason to stay indoors. It is a reason to design the rigour carefully. In practice that means a few disciplines held firmly: a clear question for each track, so that experience becomes inquiry rather than tourism; a regular rhythm of documentation, so that learning leaves a trace that can be discussed and critiqued; critique held on site, against the work and the place, not only against a presentation; and an honest final account of what was attempted, what failed and what was learned."
      },
      {
        "id": "014-22",
        "type": "text",
        "content": "There is one more discipline I would add, and it is the least comfortable. Every participant should leave something useful behind for the place: a record, a repaired path, a mapped plot, a better way of receiving visitors. A field programme that only takes from a site, even if what it takes is learning, has misunderstood its relationship to the people who live there."
      },
      {
        "id": "014-23",
        "type": "text",
        "content": "The aim is not to make the field behave like a classroom. It is to bring to the field the habits that make a classroom rigorous, while keeping everything the classroom cannot offer."
      },
      {
        "id": "014-24",
        "type": "heading",
        "content": "VI · The Older Model",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "014-25",
        "type": "text",
        "content": "There is an older model of education behind all this, and I want to name it carefully. The gurukula (गुरुकुल) was a place where learning happened by living: students worked, observed, served and studied in the same place as their teacher, and much of what they learned they absorbed by proximity rather than instruction."
      },
      {
        "id": "014-26",
        "type": "text",
        "content": "It is easy to romanticise that model, and I have no wish to. It had its exclusions and its limits, and nothing is gained by pretending otherwise. But two things in it are worth keeping, and both are things the modern campus has largely lost: learning by doing real work that matters to someone, and learning by being near people who already carry the skill and the temperament. Keep those, drop the romance, and the old model has a great deal to say to design education."
      },
      {
        "id": "014-27",
        "type": "text",
        "content": "The rooftop in Hyderabad taught children without a teacher speaking. A field campus can do the same for young designers, at the scale of a landscape. The path through the forest at Kuteeram is waiting for its first intern. It will teach them before anyone says a word."
      }
    ]
  },
  {
    "id": "essay-013",
    "title": "A Cottage Before a Village",
    "excerpt": "On Kuteeram, building one model cottage in laterite, Tandur stone and Mangalore tile before building more, and the budget as a design material.",
    "date": "December 10, 2026",
    "readTime": "6 min read",
    "tags": [
      "Kuteeram",
      "Architecture",
      "Prototyping"
    ],
    "category": "Space & making",
    "slug": "a-cottage-before-a-village",
    "image": "/blog/cover013.png",
    "content": [
      {
        "id": "013-0",
        "type": "heading",
        "content": "I · The Plan That Decides First",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "013-1",
        "type": "text",
        "content": "Long before anyone walks a path at Kuteeram, the path has already been decided. It was decided on a master plan: a drawing that settles where people will move, where water will run in the monsoon, which parts of the land will be forest, which will be garden, where the cottages sit and how services reach them without scarring the ground."
      },
      {
        "id": "013-2",
        "type": "text",
        "content": "Kuteeram is a rural regeneration and ecotourism estate in Kalaburagi district, in northern Karnataka. I lead its design and delivery, from that master plan to the first building on site. It is the largest piece of work I have taken from drawing to ground, and it has taught me more about design than any project on a screen."
      },
      {
        "id": "013-3",
        "type": "text",
        "content": "The first lesson is about authority. A master plan is the quietest drawing in a project and the most powerful. Its decisions are rarely noticed and almost never reversed. A badly placed screen can be redesigned next quarter. A badly placed walkway becomes a habit of the land, and the land keeps its habits for generations."
      },
      {
        "id": "013-4",
        "type": "heading",
        "content": "II · Why One Cottage First",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "013-5",
        "type": "text",
        "content": "The obvious move with a plan like this is to build at scale: draw the cottages, issue the drawings, and let construction run. We are not doing that. We are building one cottage first, a model of about five hundred square feet, and letting it teach us before we build another."
      },
      {
        "id": "013-6",
        "type": "text",
        "content": "This is the same principle as the miniature table, at the scale of a building. A drawing of a cottage is generous in the way all drawings are. It does not tell you how a particular laterite block behaves in the hands of a particular mason, what a detail really costs once it meets the site, how the light falls into a room at four in the afternoon in April, or which beautiful idea will become a maintenance problem in the third monsoon."
      },
      {
        "id": "013-7",
        "type": "text",
        "content": "The model cottage answers those questions with something more reliable than opinion. Every cottage after it will be better because this one exists, and cheaper, and more honest about what it is. In software we would call this a pilot. On a rural site it is simply prudence, and it is remarkable how often it is skipped."
      },
      {
        "id": "013-8",
        "type": "heading",
        "content": "III · Laterite, Stone and Tile",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "013-9",
        "type": "text",
        "content": "The cottage is built in laterite, Tandur stone and Mangalore tile. It would be easy to read those choices as aesthetic, a taste for the vernacular, a nostalgic palette. They are not chosen for how they look in a photograph. They are chosen for climate, for cost, for what local hands know how to build and repair, and for how they age."
      },
      {
        "id": "013-10",
        "type": "text",
        "content": "Laterite breathes. Stone from the region carries load and weather without ceremony. Mangalore tile sheds heavy rain and can be replaced one piece at a time by anyone with a ladder. Each of these materials is a long conversation between a region and its climate, and the conversation has been going on far longer than modern construction has. A designer who ignores it is not being modern. They are simply starting the conversation over, and usually losing it."
      },
      {
        "id": "013-11",
        "type": "text",
        "content": "There is also a matter of repair. A building is not finished when it is handed over; it begins a long life of being mended. Materials that local people know how to mend keep a building alive. Materials that need a specialist from a distant city, or a part that is no longer made, quietly sentence it to decline. When I choose a material for Kuteeram, I try to imagine the person who will fix it in fifteen years, and whether they will be able to. That person is a user too, and one the drawings rarely show."
      },
      {
        "id": "013-12",
        "type": "text",
        "content": "The objection is a fair one: is this not romanticism with a budget? I would answer it with the same test I apply to any Indic framework in design. Does it work better? Is it cooler in summer, cheaper to repair, more durable, easier for local people to build and maintain? Where the answer is yes, the vernacular is not nostalgia. It is engineering that has already been tested by time."
      },
      {
        "id": "013-13",
        "type": "heading",
        "content": "IV · The Budget as Material",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "013-14",
        "type": "text",
        "content": "Every design school teaches material. Few teach the budget as one. On site it is impossible to avoid. Kuteeram is being delivered against a tracked budget, line by line, and that ledger shapes the cottage as surely as the stone does."
      },
      {
        "id": "013-15",
        "type": "text",
        "content": "A budget is not the enemy of design. It is a description of the design in another language. Every extra course of stone, every special detail, every change made on site after the drawing was issued: all of it appears in the ledger, usually before anyone has noticed it anywhere else. Read honestly, the budget tells you where a design is wasteful, where it is fragile and where it is quietly asking more of the people who will build it than they were told."
      },
      {
        "id": "013-16",
        "type": "text",
        "content": "The ledger also keeps a designer honest about change. On every site there are moments when an idea arrives late, a better window, a different finish, an extra feature that seems small. Some of those ideas are worth it. Many are not. The budget is the place where that judgement becomes concrete, because it forces the question every designer would rather avoid: what will this cost, and what will we not do in order to pay for it? A change that cannot answer that question is not yet a decision. It is a wish."
      },
      {
        "id": "013-17",
        "type": "text",
        "content": "I would like more students to learn this early. Designers who have only worked on unconstrained briefs often treat cost as something that happens to a design afterwards. On a real site cost is inside the design from the first line, and the designer who can work with it, rather than against it, is the one whose work gets built."
      },
      {
        "id": "013-18",
        "type": "heading",
        "content": "V · Hands That Know More",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "013-19",
        "type": "text",
        "content": "On site, the designer is one voice among many, and often not the most knowledgeable one in the room. The masons, the labour and the vendors on a project like this carry knowledge that lives in the hands rather than the drawings: how a material wants to be laid, which joint will crack, what the ground will do after rain."
      },
      {
        "id": "013-20",
        "type": "text",
        "content": "The right posture is to listen, and then to decide. Listening without deciding produces a building with no idea in it. Deciding without listening produces a drawing that the site quietly rejects, one improvised change at a time. The craft of on-site delivery lives between the two, and it is a craft that no studio can teach from a distance."
      },
      {
        "id": "013-21",
        "type": "text",
        "content": "I came to this work after years of designing for screens: dashboards, design systems, complex workflows. People sometimes ask whether that background is wasted on a building site. It is the opposite. A master plan is an information architecture for land. Zoning is hierarchy. A walkway is a user flow that people will follow for decades. And the site, in return, corrects the screen designer in me: it is far less forgiving of a careless decision, and far more generous to a patient one."
      },
      {
        "id": "013-22",
        "type": "heading",
        "content": "VI · A Campus That Is Still Being Built",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "013-23",
        "type": "text",
        "content": "Kuteeram is also becoming something else: the field campus and incubation ground of the Svadharma Design Programme, the design education programme I am founding. That changes how I think about every decision on the site. A building under construction is not only a building. It is a lesson in progress."
      },
      {
        "id": "013-24",
        "type": "text",
        "content": "Students who learn vernacular architecture by watching a building rise, who learn agroforestry by working in the forest that the master plan protects, who learn documentation by recording the life of the place, learn things a classroom cannot hand them. They learn that design has consequences you can walk on. They learn that a plan is a promise to people who are not yet there."
      },
      {
        "id": "013-25",
        "type": "text",
        "content": "The model cottage, when it is finished, will stand on its own for a while: one small building on a large plan, empty, waiting. It will look modest. It should. Its job is not to impress but to teach the next one how to be built."
      }
    ]
  },
  {
    "id": "essay-007",
    "title": "At the Scale of a Billion",
    "excerpt": "On designing digital public infrastructure for everyone at once, and holding the billion and the one in mind together.",
    "date": "December 10, 2026",
    "readTime": "5 min read",
    "tags": [
      "DPI",
      "Inclusion",
      "Scale"
    ],
    "category": "Public systems",
    "slug": "at-the-scale-of-a-billion",
    "image": "/blog/cover007.png",
    "content": [
      {
        "id": "007-0",
        "type": "heading",
        "content": "I · One Decision, a Billion Times",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "007-1",
        "type": "text",
        "content": "Somewhere in a design file there is a default. A pre-selected option, a required field, a phrase in an error message, a choice about which language loads first. In a consumer app, a default like that is a small thing; get it wrong and a few thousand people are mildly annoyed. In a population-scale public system, the same default is executed a billion times, and a small wrongness becomes a national fact."
      },
      {
        "id": "007-2",
        "type": "text",
        "content": "This is the vertigo of designing for digital public infrastructure. The systems that now carry a country’s identity, its payments, its benefits, its documents, are used not by a segment but by everyone, at once, in every condition a vast and unequal country contains. A decision that would be a rounding error anywhere else is, here, a thing that happens to more people than live in most nations. You stop designing a screen and start designing a piece of civic reality. It changes what the work is."
      },
      {
        "id": "007-3",
        "type": "heading",
        "content": "II · The Edge Is a Million People",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "007-4",
        "type": "text",
        "content": "In ordinary product design we speak of edge cases, the unusual user we can safely deprioritise because there are so few of them. Population scale dissolves that comfort. When your user base is everyone, one percent is more than ten million people. The left-handed, the blind, the person whose name breaks your character limit, the district with the worst connectivity in the country, the language with the fewest speakers you still must serve, none of these is an edge you can round away. Each is a city’s worth of citizens with an equal claim."
      },
      {
        "id": "007-5",
        "type": "text",
        "content": "So the whole triage of consumer design inverts. The tail is not a tail; it is a population. The worst case is not rare; it is someone’s everyday. Designing at this scale means treating what a smaller system would call an exception as a first-class requirement, because at a billion users there are no exceptions, only groups you have chosen to serve or chosen to fail."
      },
      {
        "id": "007-6",
        "type": "heading",
        "content": "III · Voice, and Twenty-Two Languages",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "007-7",
        "type": "text",
        "content": "India makes this concrete in a way few places do, because India is not one design problem but a constitutional list of them: twenty-two official languages, dozens of scripts, hundreds of millions of people for whom text itself, in any language, is not the natural way in."
      },
      {
        "id": "007-8",
        "type": "text",
        "content": "The honest consequence is that a text-first, English-first, smartphone-first design imagination, the one most of us were trained in, is disqualifying here. The real interface for a large share of the country is voice, in the speaker’s own language, on a modest device over an unreliable network. This is not a downgrade of the design problem; it is a harder and more interesting one. It is why the most consequential Indian technology being built right now is sovereign, voice-first, multilingual artificial intelligence, meant to let a person transact with the state in the language they actually think in. Designing for that is not localisation applied at the end. It is the shape of the problem from the beginning, and a designer who cannot think natively in voice and in plurality is not yet equipped for the Indian public system."
      },
      {
        "id": "007-9",
        "type": "heading",
        "content": "IV · Designing the Rails",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "007-10",
        "type": "text",
        "content": "There is a further move that population-scale forces, and it is one design education almost never teaches: designing the rails rather than the train."
      },
      {
        "id": "007-11",
        "type": "text",
        "content": "The most powerful public systems are not applications but protocols, the shared layer on top of which thousands of other people build the actual apps. India’s digital public infrastructure works this way, a thin set of open rails for identity and payment and data on which a whole economy of services runs. Designing at this layer is a strange and demanding discipline, because you are not designing an interface a citizen touches; you are designing the constraints and affordances that shape every interface a thousand other teams will build on top of you. Your decisions propagate. A good default at the protocol layer lifts a million downstream products; a careless one entrenches a harm across all of them at once. This is design at its most invisible and its most consequential, closer to legislation than to layout, and it badly needs designers who understand that the most important screen is sometimes the one you never draw."
      },
      {
        "id": "007-12",
        "type": "heading",
        "content": "V · A Small Cruelty, Multiplied",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "007-13",
        "type": "text",
        "content": "And this is where scale becomes a moral matter, not just a technical one."
      },
      {
        "id": "007-14",
        "type": "text",
        "content": "At population scale, everything multiplies, including cruelty. A form that quietly humiliates the person who cannot complete it humiliates a hundred million of them. A default that excludes a category excludes everyone in it, nationwide, silently. A dark pattern that would be a minor sin in a shopping app becomes, in a system a citizen cannot opt out of, a form of structural coercion. The designer of a public system at scale holds a power most designers never touch: the power to make a small kindness or a small cruelty into a national condition, simply by shipping it."
      },
      {
        "id": "007-15",
        "type": "text",
        "content": "That is why the aesthetic questions and the ethical questions collapse into each other here. Clarity is mercy at scale. Dignity designed into a default is dignity delivered to everyone at once. The reverse is equally true, and equally multiplied. You cannot design honestly for a billion people while pretending your choices are neutral, because at that scale there is no such thing as a neutral choice."
      },
      {
        "id": "007-16",
        "type": "heading",
        "content": "VI · The Billion and the One",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "007-17",
        "type": "text",
        "content": "To design for one person is a craft. To design for a billion, without letting the billion blur into an abstraction that lets you forget any single one of them, is something closer to a discipline of the imagination."
      },
      {
        "id": "007-18",
        "type": "text",
        "content": "The temptation at scale is to think in aggregates, to let the citizen dissolve into a metric and the metric into a dashboard, until the person at the far end of the rails is no longer quite real. The whole of the skill is refusing that. It is holding, at the same time, the billion and the one: the vast system and the specific woman in a specific village who will meet it on a borrowed phone in her own language on the worst day of her month, and who deserves, from you, a system designed as if she were the only user in the world."
      },
      {
        "id": "007-19",
        "type": "text",
        "content": "That is the scale of the work, and the size of the responsibility. It is, I think, the most important design problem in the country. It deserves to be taught as such."
      },
      {
        "id": "007-20",
        "type": "text",
        "content": "If any of this resonates with you, I would be glad to hear from you. Write to me at vibhav.ux8@gmail.com."
      }
    ]
  },
  {
    "id": "essay-006",
    "title": "The Operator’s Console",
    "excerpt": "On designing for the person at the sharp end of state power, and the conscience that work demands.",
    "date": "December 10, 2026",
    "readTime": "6 min read",
    "tags": [
      "Security",
      "Human factors",
      "Ethics"
    ],
    "category": "National interest",
    "slug": "the-operators-console",
    "image": "/blog/cover006.png",
    "content": [
      {
        "id": "006-0",
        "type": "heading",
        "content": "I · The Console",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "006-1",
        "type": "text",
        "content": "There is a person who sits at a console in a room most of us will never enter, doing work most of us are glad someone is doing, on a tool that somebody designed and almost nobody thought hard about."
      },
      {
        "id": "006-2",
        "type": "text",
        "content": "An operator in law enforcement, in an emergency response centre, in the machinery of national security. The screen in front of them is dense with consequence. A missed detail is not a dropped conversion; it is a lead that dies, a warning that does not go out, a person who is not found in time, or, on the other side of the same coin, a wrong call that falls on someone who did nothing. The stakes run in both directions, and the operator holds them for a nine-hour shift and then comes back tomorrow and holds them again."
      },
      {
        "id": "006-3",
        "type": "text",
        "content": "I have spent the last few years designing for that operator, usually without being allowed to sit beside them, because the nature of the work keeps the designer at a distance. This essay is about what it means to design well for the person at the console, and about the thing most writing on this subject leaves out: that designing for power carries a conscience, and the good version of this work knows it."
      },
      {
        "id": "006-4",
        "type": "heading",
        "content": "II · No Time, No Second Tool",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "006-5",
        "type": "text",
        "content": "Start with what makes this room different from every consumer product ever shipped."
      },
      {
        "id": "006-6",
        "type": "text",
        "content": "The operator cannot leave. There is no competitor a tap away, no better app to switch to, no second door out of the room. The tool they were given is the tool, and they will use it whether it is good or not, because the job requires it. Feedback, the lifeblood of ordinary product design, barely exists here; there are few channels to carry a complaint out of a secure environment, and little time in the work to raise one. The operator absorbs the friction silently, the way people absorb the flaws of things they cannot change."
      },
      {
        "id": "006-7",
        "type": "text",
        "content": "And they use it under load. Not the mild load of a busy afternoon, but the specific pressure of a decision that matters, taken with incomplete information, often at an hour when the body wants to be asleep. A tool that is merely acceptable in a calm demo can become dangerous at three in the morning in the ninth hour of a shift, when attention narrows and the wrong control sits one pixel from the right one. Designing for that state, rather than for the demo, is most of the job."
      },
      {
        "id": "006-8",
        "type": "heading",
        "content": "III · The Weight on the Screen",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "006-9",
        "type": "text",
        "content": "This is where human factors stops being a nice-to-have and becomes the whole discipline."
      },
      {
        "id": "006-10",
        "type": "text",
        "content": "The serious militaries worked this out decades ago, and I have written elsewhere about their names for it. The core idea is simple and unforgiving: the human at the sharp end has a fixed and knowable set of limits, of attention, of memory, of reaction under stress, and the tool either respects those limits or breaks against them. A console that shows everything shows nothing. A workflow that demands the operator hold six things in their head has already failed, because under load the human mind holds three. Clarity here is not an aesthetic preference. It is a safety property. The hierarchy of a screen, the order in which the eye is led, the single most important thing made unmissable, these are the difference between a tool that lightens the operator’s load and one that piles onto it."
      },
      {
        "id": "006-11",
        "type": "text",
        "content": "None of this is glamorous, and none of it photographs well for a portfolio. It is the unshowy craft of making the right action the obvious one, the dangerous action deliberately harder, the critical signal impossible to miss. It is designed for the worst moment, not the average one. And it is, done properly, some of the most consequential interface work there is."
      },
      {
        "id": "006-12",
        "type": "heading",
        "content": "IV · The Conscience of the Console",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "006-13",
        "type": "text",
        "content": "Now the part the field prefers not to dwell on, and the part I refuse to skip. To design for the operator is to design for power, and power designed well is more effective, which means the designer’s choices are never neutral. A cleaner interface for a powerful tool is a more usable powerful tool. This is not a reason to refuse the work. The state has legitimate and necessary functions, and the officer trying to find a missing child or stop a real harm deserves tools that do not fight them. But it is a reason to do the work with your eyes open, and to carry into the room a second duty alongside clarity: conscience."
      },
      {
        "id": "006-14",
        "type": "text",
        "content": "In practice this means the designer of a high-power system is also, whether they accept it or not, a designer of its restraints. The audit trail that records who looked at what. The friction placed deliberately in front of an irreversible or rights-affecting action, so that it cannot be done absent-mindedly. The scope shown honestly rather than hidden. The default that protects the person on the other side of the screen, the citizen who is not in the room and did nothing wrong, unless there is a specific and accountable reason to override it. These are design decisions, and they are where a conscience actually lives in this domain, not in a mission statement but in a confirmation dialog and a logged action. A designer who builds only for the operator’s speed, and never for the restraint a free society requires of its powerful instruments, has done half the job and the easier half."
      },
      {
        "id": "006-15",
        "type": "text",
        "content": "I hold this in tension, and I think anyone honest in this field does. The work is worth doing because the functions are real and the operator deserves humane tools. The work is dangerous because the same craft that serves a good officer serves an overreaching one. The only responsible way to practise it is to design for both the operator’s need and the citizen’s protection at once, and to treat the second as seriously as the first."
      },
      {
        "id": "006-16",
        "type": "heading",
        "content": "V · Clarity as a Duty",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "006-17",
        "type": "text",
        "content": "So the standard I would hold this work to is higher than usability, and it has two halves that must be carried together."
      },
      {
        "id": "006-18",
        "type": "text",
        "content": "The first half is clarity as a duty to the operator: a tool that respects their limits, lightens their load, makes the right move obvious and the error hard, and treats their attention as the precious and finite thing it is. The second half is restraint as a duty to everyone else: an instrument whose power is legible, logged, and bounded, that makes misuse harder rather than easier, and that never mistakes the operator’s convenience for the only value in the room."
      },
      {
        "id": "006-19",
        "type": "text",
        "content": "A designer who holds only the first half builds efficient instruments with no conscience. A designer who holds only the second builds ethical systems no operator can actually use, which help no one. The craft is holding both, and it is genuinely hard, which is exactly why it deserves serious designers and a serious education, rather than being left, as it too often is, to whoever happened to be available."
      },
      {
        "id": "006-20",
        "type": "heading",
        "content": "VI · The Person on Both Sides",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "006-21",
        "type": "text",
        "content": "There are two people at every console. The operator in the chair, and the citizen on the other side of the screen who may never know the console exists. Most design for this domain remembers the first and forgets the second. The whole of what I am arguing is that you have to design for both, because a tool of state power that serves its operator well and its public badly is not a well-designed tool. It is a dangerous one that happens to be usable."
      },
      {
        "id": "006-22",
        "type": "text",
        "content": "The person who cannot leave is not only the operator bound to the console. It is also, more quietly, the citizen bound by what the console can do. To design honestly here is to keep both of them in mind at once, and to build for the second even though they will never file a review, never switch away, and never know your name. That is the conscience of the console, and it is the part of this work I would most want to teach."
      },
      {
        "id": "006-23",
        "type": "text",
        "content": "If any of this resonates with you, I would be glad to hear from you. Write to me at vibhav.ux8@gmail.com."
      }
    ]
  },
  {
    "id": "essay-018",
    "title": "The Question I Carried Out of NID",
    "excerpt": "On Swayambhu Life, Game of Trust, and the single question about trust that runs beneath ten years of very different work.",
    "date": "December 10, 2026",
    "readTime": "6 min read",
    "tags": [
      "Trust",
      "Swayambhu",
      "NID"
    ],
    "category": "Indic design",
    "slug": "the-question-i-carried-out-of-nid",
    "image": "/blog/cover018.png",
    "content": [
      {
        "id": "018-0",
        "type": "heading",
        "content": "I · One Question, Many Materials",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "018-1",
        "type": "text",
        "content": "People sometimes ask how my work fits together. I have designed dashboards for investigators, flows for a fintech start-up, a rooftop for children, a rural estate, furniture, light art, a board game and a film series. On a CV that can look like a designer who could not decide."
      },
      {
        "id": "018-2",
        "type": "text",
        "content": "The honest answer is that I have been working on one question since my time at the National Institute of Design, and answering it in different materials. The question is this: how do we design systems that people can trust, rooted in who we are?"
      },
      {
        "id": "018-3",
        "type": "text",
        "content": "This essay is about where that question came from, how it became a game, and why I think it is still the right question for the work I want to do next, in public systems and in teaching."
      },
      {
        "id": "018-4",
        "type": "heading",
        "content": "II · Swayambhu Life",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "018-5",
        "type": "text",
        "content": "My graduation project at NID was called Swayambhu Life. It was self-sponsored, which is to say that no company or institution asked for it; I chose the question and carried it myself. It asked how an Indic approach could help communities build social capital: the web of trust, reciprocity and mutual obligation that lets people rely on one another."
      },
      {
        "id": "018-6",
        "type": "text",
        "content": "Swayambhu (स्वयम्भू) means self-arising, that which comes into being of itself. I chose the word because the kind of trust I was interested in is not manufactured from outside. It cannot be installed by a campaign or mandated by a rule. It arises within a community, slowly, through repeated acts of keeping faith with one another, and it can be strengthened or weakened by the systems that community lives inside."
      },
      {
        "id": "018-7",
        "type": "text",
        "content": "I grew up with that kind of trust before I had a word for it. In the village life of Goa that my family comes from, much of what holds people together is not written down anywhere: the help given at a wedding or a death, the borrowing and lending that never reaches a ledger, the festival that only happens because everyone does their part. None of it is designed in any formal sense. All of it is a system, and a remarkably resilient one."
      },
      {
        "id": "018-8",
        "type": "text",
        "content": "The research also changed how I understood the role of a designer in such systems. A designer cannot create trust directly. What a designer can do is shape the conditions in which trust either grows or decays: whether promises are visible, whether keeping faith is noticed, whether a breach can be repaired, whether the system rewards the person who cooperates or the person who exploits. Those conditions are design decisions, and they are made, well or badly, in every system people share."
      },
      {
        "id": "018-9",
        "type": "heading",
        "content": "III · Why a Game",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "018-10",
        "type": "text",
        "content": "Research of this kind has a known weakness. Ask people about trust, and they tell you what they believe they would do, which is often more generous than what they actually do. Surveys and interviews measure the stories people tell about themselves. They are less good at measuring behaviour."
      },
      {
        "id": "018-11",
        "type": "text",
        "content": "So I turned the research into a game. Game of Trust, also called Swayambhu Seed, places players in situations where cooperation and self-interest pull against each other, and lets the consequences play out. A game does not ask what you would do. It watches what you do, and shows it back to you and to everyone at the table."
      },
      {
        "id": "018-12",
        "type": "text",
        "content": "That is the property that makes games so valuable as research and teaching instruments. A lecture can tell you what trust is. A game shows you how you actually behave when trust is tested, and it does so in a setting safe enough that people can laugh about it afterwards and talk honestly about what happened."
      },
      {
        "id": "018-13",
        "type": "text",
        "content": "Designing the game also taught me something about trust itself. Trust is not a single act but a pattern over time. A player who cooperates once and defects later is remembered differently from one who defects first and cooperates afterwards, even if the totals are the same. Order matters. Reputation accumulates. Forgiveness is possible but costly. These are things that a community knows intuitively and that a game makes visible, and they turned out to be exactly the things that matter when designing digital systems in which people must trust institutions they cannot see."
      },
      {
        "id": "018-14",
        "type": "heading",
        "content": "IV · From Thesis to Table",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "018-15",
        "type": "text",
        "content": "After NID, the game left the academic context and met the public. It was played at the Happiness Festival, a four-day retreat at Tanshikar Spice Farm in Netravali, in Goa, among people who had come for rest and reflection rather than research."
      },
      {
        "id": "018-16",
        "type": "text",
        "content": "That shift mattered more than I expected. A thesis is read by a jury. A game at a festival is played by people who owe it nothing: they will walk away the moment it stops being interesting. It was a different and more demanding test of the idea, and it taught me that a design rooted in research still has to earn its place in ordinary life. Rigour gets an idea onto the table. Only design keeps people there."
      },
      {
        "id": "018-17",
        "type": "heading",
        "content": "V · The Thread Forward",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "018-18",
        "type": "text",
        "content": "Looking back, I can see the question running through work that seemed, at the time, unrelated."
      },
      {
        "id": "018-19",
        "type": "text",
        "content": "In fintech, it took the form of a simple observation: people trust a financial system because every small interaction behaves the way they expect. Trust is not built by a slogan on a landing page. It is built by a hundred moments of predictability."
      },
      {
        "id": "018-20",
        "type": "text",
        "content": "At Pinaca, designing for investigators and analysts, it took a harder form. An analyst has to trust what a dashboard shows them, and trust it under pressure, at the end of a long shift. A confusing screen does not only slow them down. It erodes the confidence they need to act. Clarity, in that setting, is how trust is built."
      },
      {
        "id": "018-21",
        "type": "text",
        "content": "And it leads directly to the research I want to do next, on digital public infrastructure and government services. Why do citizens trust some public systems and not others? What makes a person comfortable completing a service that matters to their life, and what makes them abandon it, or hand it to an intermediary they trust more than the state's own screen? It is the same question I asked at NID, at the scale of a nation."
      },
      {
        "id": "018-22",
        "type": "text",
        "content": "There is a further connection that I did not see at the time. In each of these settings, the person who must trust the system usually cannot leave it. The investigator cannot switch tools; the citizen cannot choose another state. Where people cannot leave, they cannot express distrust by walking away, so distrust goes quiet: it shows up as workarounds, intermediaries, abandoned forms and slow erosion. Designing for trust in such systems means looking for those quiet signals, because the loud ones never come."
      },
      {
        "id": "018-23",
        "type": "heading",
        "content": "VI · What I Would Change Now",
        "metadata": {
          "level": 2
        }
      },
      {
        "id": "018-24",
        "type": "text",
        "content": "I want to be honest about the limits of the early work, because a question worth carrying for a decade should be allowed to grow up."
      },
      {
        "id": "018-25",
        "type": "text",
        "content": "The NID project was, in places, more hopeful than rigorous. It was confident that an Indic frame could help, and less careful about showing how, or about testing the claim. It moved quickly from the village to the civilisation, sometimes faster than the evidence allowed. Ten years of practice have taught me to slow down: to anchor every larger claim in a specific system, a specific user and a specific test, and to treat a framework as useful only when it produces better work."
      },
      {
        "id": "018-26",
        "type": "text",
        "content": "What has not changed is the conviction underneath. Trust is the hidden infrastructure of every system people live inside, whether that system is a village, a payment network, an investigative platform or a government service. It cannot be added at the end. It has to be designed in from the beginning, in small, ordinary, predictable acts of keeping faith."
      },
      {
        "id": "018-27",
        "type": "text",
        "content": "It is still the same question. I am simply asking it in new materials, and I expect to keep asking it for the rest of my working life."
      }
    ]
  }
];

export function getAllBlogTags(): string[] {
  const tags = new Set<string>();
  blogPosts.forEach(post => post.tags.forEach(tag => tags.add(tag)));
  return Array.from(tags).sort();
}

export function getAllBlogCategories(): string[] {
  const categories = new Set<string>();
  blogPosts.forEach(post => categories.add(post.category));
  const order = ["Teaching", "National interest", "Public systems", "Indic design", "Space & making"];
  return Array.from(categories).sort((a, b) => {
    const ia = order.indexOf(a), ib = order.indexOf(b);
    if (ia === -1 && ib === -1) return a.localeCompare(b);
    if (ia === -1) return 1;
    if (ib === -1) return -1;
    return ia - ib;
  });
}

// Get merged blog posts (original + CMS store edits + new CMS posts)
export function getMergedBlogPosts(cmsStore: CMSStore = {}): BlogPost[] {
  try {
    const cmsPosts: BlogPost[] = cmsStore['cmsBlogPosts'] ?? [];
    const deletedSet = new Set<string>(cmsStore['cmsDeletedBlogPosts'] ?? []);

    if (!cmsPosts.length) {
      return blogPosts.filter(post => !deletedSet.has(post.slug));
    }

    const mergedOriginals = blogPosts
      .filter(post => !deletedSet.has(post.slug))
      .map(originalPost => {
        const cmsPost = cmsPosts.find(p => p.slug === originalPost.slug);
        return cmsPost || originalPost;
      });

    const originalSlugs = new Set(blogPosts.map(p => p.slug));
    const newCMSPosts = cmsPosts.filter(
      cmsPost => !originalSlugs.has(cmsPost.slug) && !deletedSet.has(cmsPost.slug)
    );

    return [...mergedOriginals, ...newCMSPosts].sort((a, b) => {
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    });
  } catch (error) {
    console.error("Error merging blog posts:", error);
    return blogPosts;
  }
}

export function getBlogBySlug(slug: string, cmsStore: CMSStore = {}): BlogPost | undefined {
  return getMergedBlogPosts(cmsStore).find(post => post.slug === slug);
}

export function getBlogById(id: string, cmsStore: CMSStore = {}): BlogPost | undefined {
  return getMergedBlogPosts(cmsStore).find(post => post.id === id);
}
