export const TOPICS = ['Resumes', 'Interviews', 'Pay', 'Career moves', 'First job'];

export const ARTICLES = [
  {
    slug: 'resume-in-ten-seconds',
    title: 'Write a resume that makes sense in ten seconds',
    topic: 'Resumes',
    art: 'resume',
    daysAgo: 3,
    summary: 'A first look at a resume is short. Put the three things that matter where the eye lands first.',
    intro:
      'The first person to open your resume is usually working through a long list. They are not judging your whole career. They are asking one question: is it worth reading this one properly? Your job on page one is to make that an easy yes.',
    sections: [
      {
        heading: 'Start with the job, not with yourself',
        paragraphs: [
          'Read the listing and underline the three requirements that appear first or appear twice. Those are the ones the team argued about. If you meet them, they belong in the top third of your page, in the same words the listing uses.',
          'Skip the personal statement about being motivated. Use two lines instead: what you do, and the kind of problem you are good at.',
        ],
      },
      {
        heading: 'Write lines that carry a result',
        paragraphs: [
          'Most resume lines describe a duty. A stronger line says what changed because you were there. Numbers help, but only if they are real and you can explain them.',
        ],
        list: [
          'Duty: "Responsible for the monthly newsletter."',
          'Result: "Rebuilt the monthly newsletter, which doubled replies from customers within six months."',
          'No number? Name the outcome: "Wrote the onboarding guide that new nurses still use."',
        ],
      },
      {
        heading: 'Make it easy on the eye',
        paragraphs: [
          'Use one column, one typeface and clear dates on the right. Leave white space. Two pages are fine after ten years of work, one is better before that.',
          'Avoid skill bars and star ratings. Nobody knows what four out of five in Excel means, and software that reads resumes cannot make sense of them either.',
        ],
      },
      {
        heading: 'Test it before you send it',
        paragraphs: [
          'Hand the page to a friend for ten seconds, take it back and ask what you do for a living. If they hesitate, move things around and try again with someone else.',
        ],
      },
    ],
    checklist: [
      'The top third answers the three main requirements',
      'Every recent job has at least one line with a result',
      'Dates and job titles are easy to find',
      'The file is a PDF named with your name and the role',
    ],
  },
  {
    slug: 'talk-about-salary',
    title: 'How to talk about salary before the offer',
    topic: 'Pay',
    art: 'salary',
    daysAgo: 6,
    summary: 'You can give a clear answer about pay early on without boxing yourself in. Here is what to prepare and what to say.',
    intro:
      'The question often comes in the first call: "What are you looking for?" It feels like a trap, but the recruiter mostly wants to avoid wasting your time and theirs. A calm, prepared answer helps you both.',
    sections: [
      {
        heading: 'Know three numbers before the call',
        paragraphs: ['Write them down so you do not have to think under pressure.'],
        list: [
          'Your floor: below this, you would say no.',
          'Your target: what would feel fair for this role.',
          'The posted range: on CareerHub every listing shows it, along with what similar jobs pay.',
        ],
      },
      {
        heading: 'Let the range do the work',
        paragraphs: [
          'If the listing shows pay, use it: "I saw the range is $118k to $148k. With my experience I would expect to be in the upper half. Does that fit with what you have in mind?" You have answered the question and learned something in return.',
          'If there is no range, ask for it: "Could you share the band for this role? Then I can tell you honestly whether it works for me."',
        ],
      },
      {
        heading: 'Talk about the whole package',
        paragraphs: [
          'Base pay is one part. Ask about bonus, equity, retirement match, paid leave, health cover and how pay is reviewed. A lower base with a strong retirement match and more time off can be the better offer.',
        ],
      },
      {
        heading: 'When the offer arrives',
        paragraphs: [
          'Say thank you, ask for it in writing and take a day. If you want to ask for more, make one clear request with one reason: "I am excited about this. If you can get to $140k, I am ready to sign." Then stop talking.',
          'The worst likely answer is that the offer stands as it is. Polite requests are a normal part of hiring.',
        ],
      },
    ],
    checklist: [
      'Floor, target and posted range written down',
      'One sentence ready that says why you fit the upper half',
      'A list of questions about the rest of the package',
      'The offer in writing before you resign anywhere',
    ],
  },
  {
    slug: 'tell-me-about-yourself',
    title: 'Answer "Tell me about yourself" in ninety seconds',
    topic: 'Interviews',
    art: 'interview',
    daysAgo: 10,
    summary: 'It is the most common opening question and the easiest one to prepare. Use three short parts and stop.',
    intro:
      'This question is not asking for your life story. It is an invitation to set the agenda. A good answer gives the interviewer two or three things they will want to ask about next, and those can be the topics you know best.',
    sections: [
      {
        heading: 'Use present, past, future',
        paragraphs: ['Three parts, about thirty seconds each.'],
        list: [
          'Present: what you do now, and one thing you are proud of.',
          'Past: the experience that led here, limited to what matters for this job.',
          'Future: why this role is the next step you want.',
        ],
      },
      {
        heading: 'An example',
        paragraphs: [
          '"I plan field work for a solar company, eight engineers across two states. Last year I changed how we order spare parts, and repeat visits dropped by a third. Before that I spent four years in the Army doing supply work, which is where I learned to like a plan with a backup. I am looking for a larger operation with more sites, and yours is growing in the region I know best."',
          'It takes about forty seconds to say. It also makes the interviewer curious about the spare parts, the Army and the region.',
        ],
      },
      {
        heading: 'Practice without memorizing',
        paragraphs: [
          'Learn the three points, not the sentences. Say it out loud five times, each time with slightly different words. Record one attempt and listen for the place where you start to ramble. That is where to cut.',
        ],
      },
      {
        heading: 'End on purpose',
        paragraphs: [
          'Many good answers fade out with "so, yeah". Finish on the future part and let the silence sit. It is the interviewer’s turn.',
        ],
      },
    ],
    checklist: [
      'Three points on a card, not a script',
      'One result you can explain in detail',
      'A real reason why this company is next',
      'Under ninety seconds when you time it',
    ],
  },
  {
    slug: 'change-careers',
    title: 'Change careers without starting over',
    topic: 'Career moves',
    art: 'ladder',
    daysAgo: 14,
    summary: 'You bring more with you than you think. Map what carries over, close one gap and take the shortest step across.',
    intro:
      'A career change looks like a cliff from far away. Up close it is usually two or three smaller steps, and most of what you know comes along with you.',
    sections: [
      {
        heading: 'List what carries over',
        paragraphs: [
          'Take five listings for the job you want. Mark every requirement you already meet, even if you met it somewhere unusual. A teacher who plans a term is managing a project. A bartender who calms a full room is handling difficult customers.',
          'Most people find they already meet about half. That is your starting point, and it should lead your resume.',
        ],
      },
      {
        heading: 'Pick one gap and close it in public',
        paragraphs: [
          'Choose the missing skill that shows up in all five listings. Then do something with it that other people can see: a small project, volunteer work, a write-up. One finished piece says more than three certificates.',
        ],
      },
      {
        heading: 'Look for the half-step',
        paragraphs: ['The shortest route often changes one thing at a time.'],
        list: [
          'Same field, new role: a nurse who moves into health software.',
          'Same role, new field: an accountant who joins a game studio.',
          'Same company, new team: ask for a three-month swap or a shared project.',
        ],
      },
      {
        heading: 'Explain it in one sentence',
        paragraphs: [
          'People will ask why. Have a reason that looks forward: "I spent six years teaching math, and I want to build the tools I wished I had." If your reason is only about leaving something, keep working on it.',
        ],
      },
    ],
    checklist: [
      'Five listings marked up, with what you already meet',
      'One gap chosen and a small project planned',
      'Two half-step roles saved',
      'One sentence that explains the change',
    ],
  },
  {
    slug: 'check-a-remote-job',
    title: 'What to check before you accept a remote job',
    topic: 'Career moves',
    art: 'remote',
    daysAgo: 19,
    summary: 'Remote can mean very different things. Seven questions that show what the days will really look like.',
    intro:
      'Two jobs can both say "Remote" and have nothing in common. In one, you plan your own day and meet twice a week. In the other, you sit in video calls from nine to five. Ask before you sign.',
    sections: [
      {
        heading: 'Questions about time',
        paragraphs: ['Working hours decide how remote work feels more than anything else.'],
        list: [
          'Which hours does everyone need to be online?',
          'How many hours of meetings did the team have last week?',
          'What happens when someone writes at 9 pm?',
        ],
      },
      {
        heading: 'Questions about place',
        paragraphs: [
          'Remote often means remote within a country, a state or a time zone. Ask where you are allowed to work from, for how long, and whether your pay changes if you move. Get the answer in writing if you plan to use it.',
        ],
      },
      {
        heading: 'Questions about people',
        paragraphs: [
          'Ask how many people on the team are remote. If you would be the only one, find out how decisions reach you. A team that writes things down is a good sign. Ask to see an example, such as a project note or a meeting summary with the details removed.',
        ],
      },
      {
        heading: 'Questions about money',
        paragraphs: [
          'Who pays for your desk, chair and internet? Is there a budget for travel to meet the team, and how often does that happen? Small amounts add up over a year.',
        ],
      },
    ],
    checklist: [
      'Shared hours and time zone are clear',
      'Rules about where you can work are in writing',
      'You have spoken to someone who does the job remotely',
      'You know what equipment is paid for',
    ],
  },
  {
    slug: 'cover-letter',
    title: 'A cover letter worth opening',
    topic: 'Resumes',
    art: 'letter',
    daysAgo: 24,
    summary: 'Three short paragraphs beat a full page. Say why this job, what you have done and what you would do first.',
    intro:
      'Many cover letters repeat the resume in longer sentences. That is a missed chance. The letter is the one place where you can show how you think about this particular job.',
    sections: [
      {
        heading: 'Paragraph one: why this job',
        paragraphs: [
          'Name something specific you could only know by paying attention. Not "I admire your innovative culture", but "Your outage reports are the clearest I have read, and I would like to write the next one, hopefully a short one."',
        ],
      },
      {
        heading: 'Paragraph two: one story',
        paragraphs: [
          'Pick the requirement that matters most and tell one short story that proves it. What was the situation, what did you do, what happened? Four sentences are enough.',
        ],
      },
      {
        heading: 'Paragraph three: your first month',
        paragraphs: [
          'Say what you would want to learn or look at first. It shows that you have pictured yourself in the job, and it gives the interviewer an easy place to start.',
        ],
      },
      {
        heading: 'Leave these out',
        paragraphs: ['A letter gets stronger with every line you remove.'],
        list: [
          'Apologies for what you have not done',
          'A list of adjectives about yourself',
          'Your full history, which is in the resume',
          '"To whom it may concern", if a name or team is in the listing',
        ],
      },
    ],
    checklist: [
      'Fewer than 250 words',
      'One detail that fits only this company',
      'One story with an outcome',
      'Read out loud once, with the mistakes fixed',
    ],
  },
  {
    slug: 'internship-without-experience',
    title: 'Get an internship with nothing on your resume yet',
    topic: 'First job',
    art: 'first',
    daysAgo: 29,
    summary: 'Teams do not expect a work history from interns. They look for signs that you finish things and learn quickly.',
    intro:
      'Everyone who hires interns knows that experience is thin at the start. What they look for is evidence that you are curious, dependable and able to finish something. You probably have more of that evidence than you think.',
    sections: [
      {
        heading: 'Count what you have',
        paragraphs: ['All of these belong on a first resume.'],
        list: [
          'A class project, with what you did yourself',
          'A summer job, including the unglamorous parts',
          'A club, team or event you helped to run',
          'Something you made because you wanted to',
        ],
      },
      {
        heading: 'Make one thing you can show',
        paragraphs: [
          'Pick something small that fits the field and finish it in two weekends. For design, redo the menu of a café you like. For data, answer one question about your city with public numbers. For writing, interview someone with an unusual job. Then write half a page about what you decided and why.',
        ],
      },
      {
        heading: 'Apply to fewer places, better',
        paragraphs: [
          'Ten careful applications usually do more than sixty copies. For each one, read what the company makes, use it if you can, and mention it in your first two sentences.',
        ],
      },
      {
        heading: 'Ask people, not only websites',
        paragraphs: [
          'Write to someone who did the job last year and ask one short question. Many people answer, because they remember being in your place.',
        ],
      },
    ],
    checklist: [
      'One finished project with a short write-up',
      'A one-page resume that includes non-work experience',
      'Ten saved internships with their closing dates',
      'Two messages sent to people in the field',
    ],
  },
  {
    slug: 'after-the-interview',
    title: 'What to do in the week after an interview',
    topic: 'Interviews',
    art: 'week',
    daysAgo: 33,
    summary: 'Waiting is the hard part. A simple plan for the first day, the third day and the day the deadline passes.',
    intro:
      'You have left the call and now nothing happens. The silence usually says more about calendars than about you. Here is how to use the week.',
    sections: [
      {
        heading: 'The same day: write it down',
        paragraphs: [
          'Note the questions you were asked, the names of everyone you met and anything you wish you had said better. You will need this for the next round, and it is surprising how much is gone by the next morning.',
        ],
      },
      {
        heading: 'Within a day: say thank you',
        paragraphs: [
          'Send two or three sentences. Mention one thing from the conversation, and add one thing you forgot to say if it helps. Do not send the same message to four people. They will compare.',
        ],
      },
      {
        heading: 'Midweek: keep going',
        paragraphs: [
          'Apply somewhere else. It takes the weight off this one answer, and it improves your position if two offers arrive close together. Until you have signed, you are still looking.',
        ],
      },
      {
        heading: 'When the date passes',
        paragraphs: [
          'Wait one working day after the date they gave you, then write once: "I enjoyed our conversation on Tuesday and I am still very interested. Is there any news on timing?" If a week goes by without a reply, let it rest and move on. You can always say yes later.',
        ],
      },
      {
        heading: 'If the answer is no',
        paragraphs: [
          'Thank them, ask for one piece of feedback and leave the door open. The second choice for one role is often the first call for the next.',
        ],
      },
    ],
    checklist: [
      'Notes written on the same day',
      'A short thank-you sent within a day',
      'At least one other application this week',
      'A reminder set for the day after their deadline',
    ],
  },
];

const words = (article) =>
  [
    article.intro,
    ...article.sections.flatMap((section) => [section.heading, ...section.paragraphs, ...(section.list ?? [])]),
    ...article.checklist,
  ]
    .join(' ')
    .split(/\s+/).length;

for (const article of ARTICLES) {
  article.minutes = Math.max(2, Math.round(words(article) / 200));
}

export const ARTICLE_BY_SLUG = Object.fromEntries(ARTICLES.map((article) => [article.slug, article]));
