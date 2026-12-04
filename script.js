// -------------------------------------------------------------------------
    // 1. THEME MANAGEMENT (DEFAULT LIGHT ARCHIVAL PAPER <-> OFF-BLACK DARK)
    // -------------------------------------------------------------------------
    function applyTheme(mode) {
      const root = document.documentElement;
      const label = document.getElementById('theme-toggle-label');
      const icon = document.getElementById('theme-toggle-icon');

      if (mode === 'dark') {
        root.classList.add('dark');
        if (label) label.textContent = 'Light Paper';
        if (icon) {
          icon.innerHTML = '<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="8" r="3" stroke="currentColor" stroke-width="1.35"/><path d="M8 1.5V3M8 13V14.5M1.5 8H3M13 8H14.5M3.4 3.4L4.5 4.5M11.5 11.5L12.6 12.6M12.6 3.4L11.5 4.5M4.5 11.5L3.4 12.6" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>';
        }
      } else {
        root.classList.remove('dark');
        if (label) label.textContent = 'Off-Black';
        if (icon) {
          icon.innerHTML = '<svg class="w-3.5 h-3.5" viewBox="0 0 16 16" fill="none"><path d="M13.2 10.2A5.5 5.5 0 0 1 5.8 2.8a5.5 5.5 0 1 0 7.4 7.4Z" stroke="currentColor" stroke-width="1.35" stroke-linejoin="round"/></svg>';
        }
      }
    }

    function toggleTheme() {
      const isDark = document.documentElement.classList.contains('dark');
      applyTheme(isDark ? 'light' : 'dark');
    }

    // -------------------------------------------------------------------------
    // 2. CUSTOM MINIMALIST 16x16 SVG ZODIAC GLYPHS
    // -------------------------------------------------------------------------
    const ZODIAC_SVGS = {
      aries: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M8 14V8C8 5 6.5 2.5 4.4 2.5C2.9 2.5 2 3.6 2.3 4.9M8 8C8 5 9.5 2.5 11.6 2.5C13.1 2.5 14 3.6 13.7 4.9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      taurus: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><circle cx="8" cy="10" r="3.8" stroke="currentColor" stroke-width="1.4"/><path d="M3.5 2.5C3.5 4.8 5.4 6.2 8 6.2C10.6 6.2 12.5 4.8 12.5 2.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      gemini: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M3 2.5C6.2 3.6 9.8 3.6 13 2.5M3 13.5C6.2 12.4 9.8 12.4 13 13.5M6 3.3V12.7M10 3.3V12.7" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      cancer: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><circle cx="4.5" cy="6" r="2" stroke="currentColor" stroke-width="1.4"/><circle cx="11.5" cy="10" r="2" stroke="currentColor" stroke-width="1.4"/><path d="M4.5 4C8 2.5 12 4 13.5 7M11.5 12C8 13.5 4 12 2.5 9" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      leo: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><circle cx="4.5" cy="10.5" r="2.2" stroke="currentColor" stroke-width="1.4"/><path d="M6.5 9.5C6 6 7.5 2.5 10.2 2.5C12.2 2.5 13 4.2 12 6.8L10.8 10C10.2 11.8 11 13.5 13 13.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>',
      virgo: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M2.5 4.5V11.5M2.5 6C2.5 4.5 4.5 4.5 4.5 6V11.5M4.5 6C4.5 4.5 6.8 4.5 6.8 6V11.5M6.8 6C6.8 4.5 9.2 4.5 9.2 6V11.5C9.2 13 10.8 13.8 12.5 12.5M9.2 7.5C11.2 6.2 13.5 7.5 12.2 10.2L9.5 13.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round"/></svg>',
      libra: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M2.5 12.5H13.5M2.5 9.5H5.5C5.2 8.9 5 8.2 5 7.5C5 5.8 6.3 4.5 8 4.5C9.7 4.5 11 5.8 11 7.5C11 8.2 10.8 8.9 10.5 9.5H13.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      scorpio: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M2.5 4.5V11.5M2.5 6C2.5 4.5 5 4.5 5 6V11.5M5 6C5 4.5 7.5 4.5 7.5 6V11.5C7.5 13 9 13.5 10.5 12.5L13.5 10M11.5 9.8H13.7V12" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      sagittarius: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M3 13L13 3M8.5 3H13V7.5M4.5 7.5L8.5 11.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      capricorn: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M2.5 5.5L5 3V11.5M5 6.5C5 4.8 7.5 4.8 7.5 6.5V12.5C7.5 14 9.5 14.5 11 13.5C12.8 12.3 13.5 10 12 8.8C10.6 7.7 8.8 8.8 9.2 10.5C9.5 12 11.5 12.5 13.5 11.5" stroke="currentColor" stroke-width="1.35" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      aquarius: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M2 6L4.5 4L7 6L9.5 4L12 6L14 4.5M2 11L4.5 9L7 11L9.5 9L12 11L14 9.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
      pisces: '<svg class="w-5 h-5" viewBox="0 0 16 16" fill="none"><path d="M4 2.5C6.2 5.5 6.2 10.5 4 13.5M12 2.5C9.8 5.5 9.8 10.5 12 13.5M2.5 8H13.5" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>'
    };

    // -------------------------------------------------------------------------
    // 3. 12 ZODIAC ARCHETYPES IN PLAIN, EASY-TO-UNDERSTAND LANGUAGE
    // -------------------------------------------------------------------------
    const ZODIAC_DATA = {
      aries: {
        name: 'Aries', element: 'Fire',
        clues: 'direct honesty, quick decision-making, competitive energy, and a strong bias toward taking action',
        whyText: 'Across the 50 questions, you repeatedly favored fast action, straightforward honesty, and tackling challenges head-on instead of hesitating.'
      },
      taurus: {
        name: 'Taurus', element: 'Earth',
        clues: 'steady patience, practical common sense, calm reliability, and finishing what you start',
        whyText: 'Your answers leaned heavily toward real-world practicality, steady pacing, and sticking with proven routines rather than chasing sudden changes.'
      },
      gemini: {
        name: 'Gemini', element: 'Air',
        clues: 'quick curiosity, lively conversation, mental flexibility, and juggling multiple ideas at once',
        whyText: 'You consistently picked options showing curiosity, quick thinking, and enjoyment of exploring several ideas or conversations in parallel.'
      },
      cancer: {
        name: 'Cancer', element: 'Water',
        clues: 'deep loyalty to close friends, emotional awareness, thoughtfulness, and protecting people you care about',
        whyText: 'Your choices showed strong emotional sensitivity, preference for a tight circle of trusted people, and care for how decisions affect others.'
      },
      leo: {
        name: 'Leo', element: 'Fire',
        clues: 'warm confidence, expressive energy, standing by personal values, and natural leadership in groups',
        whyText: 'You stood out for expressive warmth, clear personal convictions, and feeling comfortable stepping forward in social or team settings.'
      },
      virgo: {
        name: 'Virgo', element: 'Earth',
        clues: 'attention to detail, organized planning, practical problem-solving, and high personal standards',
        whyText: 'Your answers pointed strongly toward careful organization, noticing small details others miss, and fixing problems step by step.'
      },
      libra: {
        name: 'Libra', element: 'Air',
        clues: 'fairness, tactful communication, weighing every side before judging, and keeping peace in groups',
        whyText: 'You repeatedly chose diplomatic feedback, balanced thinking, and keeping harmony between people when tension comes up.'
      },
      scorpio: {
        name: 'Scorpio', element: 'Water',
        clues: 'intense focus, reading between the lines, selective trust, and digging for the deeper truth',
        whyText: 'Your answers revealed deep concentration, a habit of looking beneath the surface of what people say, and strong loyalty to a small inner circle.'
      },
      sagittarius: {
        name: 'Sagittarius', element: 'Fire',
        clues: 'love of freedom, big-picture curiosity, candid honesty, and dislike of rigid rules',
        whyText: 'You strongly favored open-ended exploration, candid truth-telling, and freedom to follow curiosity over strict schedules.'
      },
      capricorn: {
        name: 'Capricorn', element: 'Earth',
        clues: 'self-discipline, long-term planning, calm objectivity, and getting work done ahead of time',
        whyText: 'Your responses emphasized responsibility, structured planning, calm logic under pressure, and finishing tasks well before deadlines.'
      },
      aquarius: {
        name: 'Aquarius', element: 'Air',
        clues: 'independent thinking, questioning tradition, future-focused ideas, and calm objectivity',
        whyText: 'You consistently favored original ideas, reinventing old systems, and stepping back to look at problems with cool, independent logic.'
      },
      pisces: {
        name: 'Pisces', element: 'Water',
        clues: 'vivid imagination, deep empathy, reading subtle moods, and creative flexibility',
        whyText: 'Your answers reflected rich imagination, natural empathy for what others are feeling, and an intuitive, go-with-the-flow mindset.'
      }
    };

    // -------------------------------------------------------------------------
    // 4. 50 RESEARCH-BACKED STATEMENTS + ZODIAC AFFINITY WEIGHTS
    // Item design follows the balanced, interleaved approach used by open
    // psychometric inventories (IPIP Big Five markers and the OEJTS), while
    // every statement here is original to AetherType.
    // References: https://openpsychometrics.org/tests/IPIP-BFFM/
    //             https://openpsychometrics.org/tests/OEJTS/
    // -------------------------------------------------------------------------
    const QUESTIONS = [
      // --- AXIS 1: EXTRAVERSION (E) vs INTROVERSION (I) [13 Items] ---
      { id: 1, axis: 'EI', pole: 'E', weight: 1.15, facet: 'Social Recharge',
        text: 'After a busy week, talking with people gives me more energy than spending time alone.',
        agreeZodiac: { leo: 2.2, sagittarius: 2.0, gemini: 1.8, libra: 1.5 },
        disagreeZodiac: { scorpio: 2.0, cancer: 1.8, virgo: 1.6, pisces: 1.6 } },
      { id: 2, axis: 'EI', pole: 'I', weight: 1.0, facet: 'Thinking Before Speaking',
        text: 'I like to sort out my thoughts before I speak in a group.',
        agreeZodiac: { capricorn: 1.9, virgo: 1.8, scorpio: 1.8, aquarius: 1.5 },
        disagreeZodiac: { aries: 2.0, gemini: 1.9, leo: 1.7 } },
      { id: 3, axis: 'EI', pole: 'E', weight: 1.0, facet: 'Breaking the Ice',
        text: 'In a room full of new people, I usually introduce myself first.',
        agreeZodiac: { libra: 2.2, leo: 2.0, aries: 1.8, gemini: 1.7 },
        disagreeZodiac: { cancer: 1.9, taurus: 1.8, scorpio: 1.7 } },
      { id: 4, axis: 'EI', pole: 'I', weight: 1.15, facet: 'Social Battery',
        text: 'Even when I like everyone there, a long time socializing leaves me drained.',
        agreeZodiac: { pisces: 2.1, cancer: 1.9, taurus: 1.7, virgo: 1.6 },
        disagreeZodiac: { leo: 2.1, sagittarius: 1.9, libra: 1.6 } },
      { id: 5, axis: 'EI', pole: 'E', weight: 1.0, facet: 'Talking Ideas Out',
        text: 'Saying an idea out loud helps me understand it better than thinking alone.',
        agreeZodiac: { gemini: 2.3, libra: 1.8, aries: 1.6 },
        disagreeZodiac: { scorpio: 1.9, aquarius: 1.8, capricorn: 1.7 } },
      { id: 6, axis: 'EI', pole: 'I', weight: 1.0, facet: 'Close Circle',
        text: 'I would rather have a few close friends than a large group of casual ones.',
        agreeZodiac: { scorpio: 2.4, cancer: 2.1, taurus: 1.9 },
        disagreeZodiac: { gemini: 2.0, sagittarius: 1.9, libra: 1.8 } },
      { id: 7, axis: 'EI', pole: 'E', weight: 1.0, facet: 'Open Expressiveness',
        text: 'People can usually tell how I feel because I show my reactions openly.',
        agreeZodiac: { aries: 2.2, leo: 2.2, sagittarius: 1.8 },
        disagreeZodiac: { scorpio: 2.2, capricorn: 1.9, aquarius: 1.6 } },
      { id: 8, axis: 'EI', pole: 'I', weight: 1.0, facet: 'Quiet Focus',
        text: 'I think best when I have quiet time with no interruptions.',
        agreeZodiac: { aquarius: 2.0, virgo: 1.9, capricorn: 1.8, pisces: 1.7 },
        disagreeZodiac: { gemini: 1.9, leo: 1.8, libra: 1.6 } },
      { id: 9, axis: 'EI', pole: 'E', weight: 1.0, facet: 'Group Energy',
        text: 'Fast group brainstorming gives me energy and brings out my best ideas.',
        agreeZodiac: { gemini: 2.2, aries: 1.9, sagittarius: 1.8, leo: 1.6 },
        disagreeZodiac: { taurus: 1.9, virgo: 1.8, cancer: 1.6 } },
      { id: 10, axis: 'EI', pole: 'I', weight: 1.0, facet: 'Measured Replies',
        text: 'When I am asked something important, I like to pause and think before I answer.',
        agreeZodiac: { libra: 1.9, virgo: 1.8, capricorn: 1.8, pisces: 1.6 },
        disagreeZodiac: { aries: 2.3, sagittarius: 1.8, gemini: 1.6 } },
      { id: 11, axis: 'EI', pole: 'E', weight: 1.0, facet: 'Weekend Pace',
        text: 'I feel restless if I spend a whole weekend at home without seeing anyone.',
        agreeZodiac: { sagittarius: 2.2, leo: 1.9, gemini: 1.9, aries: 1.7 },
        disagreeZodiac: { taurus: 2.1, cancer: 1.9, pisces: 1.8, scorpio: 1.6 } },
      { id: 12, axis: 'EI', pole: 'I', weight: 1.0, facet: 'Observing First',
        text: 'In big meetings, I usually listen first and speak only when I have something clear to say.',
        agreeZodiac: { scorpio: 2.2, capricorn: 2.0, aquarius: 1.7 },
        disagreeZodiac: { leo: 2.0, aries: 1.9, gemini: 1.7 } },
      { id: 13, axis: 'EI', pole: 'E', weight: 1.0, facet: 'Lively Environments',
        text: 'I enjoy being in the middle of busy events with lots of conversations.',
        agreeZodiac: { leo: 2.3, gemini: 2.1, libra: 1.8 },
        disagreeZodiac: { cancer: 2.0, virgo: 1.8, taurus: 1.8 } },

      // --- AXIS 2: INTUITION (N) vs SENSING (S) [13 Items] ---
      { id: 14, axis: 'NS', pole: 'N', weight: 1.15, facet: 'Big-Picture Patterns',
        text: 'I care more about big patterns and future possibilities than everyday details.',
        agreeZodiac: { aquarius: 2.3, pisces: 2.0, sagittarius: 1.8, scorpio: 1.6 },
        disagreeZodiac: { taurus: 2.2, virgo: 2.1, capricorn: 1.8 } },
      { id: 15, axis: 'NS', pole: 'S', weight: 1.15, facet: 'Proven Facts',
        text: 'I trust real experience and facts more than theories or guesses.',
        agreeZodiac: { taurus: 2.3, virgo: 2.2, capricorn: 2.0 },
        disagreeZodiac: { aquarius: 2.1, pisces: 2.1, sagittarius: 1.8 } },
      { id: 16, axis: 'NS', pole: 'N', weight: 1.0, facet: 'Metaphors & Symbols',
        text: 'I often use stories or comparisons to explain an idea.',
        agreeZodiac: { pisces: 2.4, sagittarius: 2.0, gemini: 1.8, aquarius: 1.6 },
        disagreeZodiac: { virgo: 2.0, capricorn: 1.9, taurus: 1.8 } },
      { id: 17, axis: 'NS', pole: 'S', weight: 1.0, facet: 'Noticing Details',
        text: 'I quickly notice small changes in a room or in how something is put together.',
        agreeZodiac: { virgo: 2.4, taurus: 2.1, cancer: 1.7 },
        disagreeZodiac: { sagittarius: 1.9, aquarius: 1.8, pisces: 1.7 } },
      { id: 18, axis: 'NS', pole: 'N', weight: 1.0, facet: 'Looking Ahead',
        text: 'I spend more time imagining the future than thinking about today’s errands.',
        agreeZodiac: { aquarius: 2.4, sagittarius: 2.1, capricorn: 1.5 },
        disagreeZodiac: { taurus: 2.2, cancer: 1.8, virgo: 1.7 } },
      { id: 19, axis: 'NS', pole: 'S', weight: 1.0, facet: 'Step-by-Step Learning',
        text: 'When I learn something new, I prefer clear steps and real examples.',
        agreeZodiac: { virgo: 2.2, capricorn: 2.0, taurus: 1.9 },
        disagreeZodiac: { aquarius: 2.1, gemini: 1.9, sagittarius: 1.8 } },
      { id: 20, axis: 'NS', pole: 'N', weight: 1.0, facet: 'Fresh Approaches',
        text: 'I get excited about finding a new way to do something instead of the usual way.',
        agreeZodiac: { aquarius: 2.5, aries: 2.0, sagittarius: 1.8 },
        disagreeZodiac: { taurus: 2.4, cancer: 2.0, capricorn: 1.8 } },
      { id: 21, axis: 'NS', pole: 'S', weight: 1.0, facet: 'Practical Results',
        text: 'I judge an idea by whether it works in real life right now.',
        agreeZodiac: { capricorn: 2.2, taurus: 2.1, virgo: 2.0 },
        disagreeZodiac: { pisces: 2.1, aquarius: 1.9, sagittarius: 1.7 } },
      { id: 22, axis: 'NS', pole: 'N', weight: 1.0, facet: 'Reading Between Lines',
        text: 'I often look for the deeper meaning behind what people say.',
        agreeZodiac: { scorpio: 2.5, pisces: 2.0, cancer: 1.8 },
        disagreeZodiac: { aries: 1.9, taurus: 1.8, sagittarius: 1.6 } },
      { id: 23, axis: 'NS', pole: 'S', weight: 1.0, facet: 'Hands-On Focus',
        text: 'I feel most satisfied when I can see clear progress on practical tasks.',
        agreeZodiac: { taurus: 2.3, virgo: 2.0, capricorn: 1.9, aries: 1.6 },
        disagreeZodiac: { pisces: 2.2, aquarius: 1.9, gemini: 1.6 } },
      { id: 24, axis: 'NS', pole: 'N', weight: 1.0, facet: 'What-If Thinking',
        text: 'One interesting idea often starts a chain of "what if" thoughts in my mind.',
        agreeZodiac: { gemini: 2.2, pisces: 2.2, aquarius: 2.0, sagittarius: 1.8 },
        disagreeZodiac: { taurus: 2.1, capricorn: 1.9, virgo: 1.7 } },
      { id: 25, axis: 'NS', pole: 'S', weight: 1.0, facet: 'Accurate Recall',
        text: 'When I tell a story, I remember the exact facts, numbers, and order of events.',
        agreeZodiac: { virgo: 2.4, capricorn: 2.0, gemini: 1.5 },
        disagreeZodiac: { pisces: 2.3, sagittarius: 1.9, leo: 1.6 } },
      { id: 26, axis: 'NS', pole: 'N', weight: 1.0, facet: 'Deep Questions',
        text: 'I enjoy talking about big life questions even when there is no practical answer.',
        agreeZodiac: { sagittarius: 2.4, aquarius: 2.2, gemini: 1.8, pisces: 1.6 },
        disagreeZodiac: { taurus: 2.1, capricorn: 1.9, virgo: 1.8 } },

      // --- AXIS 3: THINKING (T) vs FEELING (F) [12 Items] ---
      { id: 27, axis: 'TF', pole: 'T', weight: 1.15, facet: 'Logic Over Harmony',
        text: 'When a decision is hard, I put logic first, even if it upsets someone.',
        agreeZodiac: { aquarius: 2.2, capricorn: 2.1, virgo: 1.8, scorpio: 1.7 },
        disagreeZodiac: { libra: 2.3, cancer: 2.2, pisces: 2.0 } },
      { id: 28, axis: 'TF', pole: 'F', weight: 1.15, facet: 'People Impact First',
        text: 'Before I choose, I think about how everyone involved will feel.',
        agreeZodiac: { cancer: 2.4, pisces: 2.2, libra: 2.1 },
        disagreeZodiac: { aquarius: 2.1, capricorn: 2.0, aries: 1.8 } },
      { id: 29, axis: 'TF', pole: 'T', weight: 1.0, facet: 'Stepping Back',
        text: 'I can set my feelings aside to judge whether an argument makes sense.',
        agreeZodiac: { aquarius: 2.4, virgo: 2.0, capricorn: 1.9, gemini: 1.6 },
        disagreeZodiac: { cancer: 2.2, pisces: 2.0, leo: 1.7 } },
      { id: 30, axis: 'TF', pole: 'F', weight: 1.0, facet: 'Sensing the Room',
        text: 'I notice right away when a room feels tense, and I want to make it better.',
        agreeZodiac: { libra: 2.4, cancer: 2.2, pisces: 2.0, leo: 1.5 },
        disagreeZodiac: { aquarius: 2.2, capricorn: 1.9, scorpio: 1.6 } },
      { id: 31, axis: 'TF', pole: 'T', weight: 1.0, facet: 'Direct Honesty',
        text: 'I think honest feedback is more respectful than softening it to protect someone’s feelings.',
        agreeZodiac: { aries: 2.4, sagittarius: 2.2, capricorn: 1.8, scorpio: 1.7 },
        disagreeZodiac: { libra: 2.3, pisces: 2.1, cancer: 1.9 } },
      { id: 32, axis: 'TF', pole: 'F', weight: 1.0, facet: 'Gentle Feedback',
        text: 'When I give criticism, I add encouragement so the other person feels supported.',
        agreeZodiac: { libra: 2.4, leo: 1.9, cancer: 1.9, pisces: 1.8 },
        disagreeZodiac: { aries: 2.2, aquarius: 1.9, capricorn: 1.7 } },
      { id: 33, axis: 'TF', pole: 'T', weight: 1.0, facet: 'Consistent Rules',
        text: 'Being fair means applying the same rules to everyone, with no exceptions.',
        agreeZodiac: { capricorn: 2.3, aquarius: 2.0, virgo: 1.9, libra: 1.5 },
        disagreeZodiac: { pisces: 2.2, cancer: 2.1, leo: 1.6 } },
      { id: 34, axis: 'TF', pole: 'F', weight: 1.0, facet: 'Individual Context',
        text: 'Being fair means considering each person’s situation and feelings before judging.',
        agreeZodiac: { pisces: 2.4, cancer: 2.2, libra: 1.9 },
        disagreeZodiac: { capricorn: 2.1, virgo: 1.9, aries: 1.7 } },
      { id: 35, axis: 'TF', pole: 'T', weight: 1.0, facet: 'Fixing the Problem',
        text: 'When a friend shares a problem, my first instinct is to find the cause and suggest a solution.',
        agreeZodiac: { virgo: 2.4, capricorn: 2.0, aquarius: 1.9, aries: 1.6 },
        disagreeZodiac: { cancer: 2.2, pisces: 2.2, libra: 1.7 } },
      { id: 36, axis: 'TF', pole: 'F', weight: 1.0, facet: 'Listening First',
        text: 'When a friend is upset, I listen and comfort them before giving advice.',
        agreeZodiac: { cancer: 2.4, pisces: 2.3, libra: 1.9, leo: 1.6 },
        disagreeZodiac: { virgo: 2.1, capricorn: 2.0, aquarius: 1.8 } },
      { id: 37, axis: 'TF', pole: 'T', weight: 1.0, facet: 'Friendly Debate',
        text: 'I enjoy a good debate about ideas and rarely take disagreement personally.',
        agreeZodiac: { gemini: 2.2, aquarius: 2.2, aries: 1.9, sagittarius: 1.8 },
        disagreeZodiac: { cancer: 2.3, pisces: 2.0, taurus: 1.7 } },
      { id: 38, axis: 'TF', pole: 'F', weight: 1.0, facet: 'Heart-Led Choices',
        text: 'My biggest life choices are guided by my values and what feels meaningful to me.',
        agreeZodiac: { leo: 2.2, scorpio: 2.0, pisces: 2.0, cancer: 1.9 },
        disagreeZodiac: { capricorn: 2.0, virgo: 1.9, aquarius: 1.7 } },

      // --- AXIS 4: JUDGING (J) vs PERCEIVING (P) [12 Items] ---
      { id: 39, axis: 'JP', pole: 'J', weight: 1.15, facet: 'Settled Plans',
        text: 'I feel calmer once a plan is decided and on my calendar.',
        agreeZodiac: { capricorn: 2.4, virgo: 2.1, taurus: 2.0, scorpio: 1.7 },
        disagreeZodiac: { sagittarius: 2.3, gemini: 2.2, pisces: 1.9 } },
      { id: 40, axis: 'JP', pole: 'P', weight: 1.15, facet: 'Keeping Options Open',
        text: 'I like to keep my options open in case something better comes along.',
        agreeZodiac: { gemini: 2.4, sagittarius: 2.3, pisces: 2.0, aquarius: 1.7 },
        disagreeZodiac: { capricorn: 2.3, taurus: 2.2, virgo: 2.0 } },
      { id: 41, axis: 'JP', pole: 'J', weight: 1.0, facet: 'Lists & Schedules',
        text: 'I do my best work with a clear schedule, a to-do list, and set milestones.',
        agreeZodiac: { virgo: 2.5, capricorn: 2.4, taurus: 1.8 },
        disagreeZodiac: { pisces: 2.3, sagittarius: 2.2, gemini: 1.9 } },
      { id: 42, axis: 'JP', pole: 'P', weight: 1.0, facet: 'Flexible Flow',
        text: 'Strict schedules feel too tight; I work best when I can follow my energy and curiosity.',
        agreeZodiac: { sagittarius: 2.4, aquarius: 2.1, pisces: 2.0, gemini: 1.9 },
        disagreeZodiac: { capricorn: 2.4, virgo: 2.3, taurus: 1.9 } },
      { id: 43, axis: 'JP', pole: 'J', weight: 1.0, facet: 'Finishing Early',
        text: 'I prefer to finish important work early instead of rushing at the deadline.',
        agreeZodiac: { capricorn: 2.4, virgo: 2.3, cancer: 1.7 },
        disagreeZodiac: { gemini: 2.1, sagittarius: 2.0, aries: 1.8 } },
      { id: 44, axis: 'JP', pole: 'P', weight: 1.0, facet: 'Last-Minute Spark',
        text: 'A close deadline sharpens my focus and gives me a burst of creative energy.',
        agreeZodiac: { aries: 2.2, gemini: 2.1, sagittarius: 1.9, aquarius: 1.7 },
        disagreeZodiac: { virgo: 2.3, capricorn: 2.2, taurus: 1.9 } },
      { id: 45, axis: 'JP', pole: 'J', weight: 1.0, facet: 'Tidy Space',
        text: 'An organized workspace and a steady routine help keep my mind clear.',
        agreeZodiac: { virgo: 2.5, taurus: 2.2, capricorn: 2.0 },
        disagreeZodiac: { sagittarius: 2.1, pisces: 2.0, aquarius: 1.9 } },
      { id: 46, axis: 'JP', pole: 'P', weight: 1.0, facet: 'Spontaneous Detours',
        text: 'On trips or projects, I enjoy unexpected detours more than a strict plan.',
        agreeZodiac: { sagittarius: 2.5, gemini: 2.1, pisces: 2.0, aries: 1.7 },
        disagreeZodiac: { virgo: 2.3, capricorn: 2.2, taurus: 2.0 } },
      { id: 47, axis: 'JP', pole: 'J', weight: 1.0, facet: 'One Task at a Time',
        text: 'I prefer to finish one project completely before starting another.',
        agreeZodiac: { taurus: 2.3, capricorn: 2.2, scorpio: 2.0, virgo: 1.9 },
        disagreeZodiac: { gemini: 2.4, sagittarius: 2.1, aquarius: 1.8 } },
      { id: 48, axis: 'JP', pole: 'P', weight: 1.0, facet: 'Juggling Projects',
        text: 'I enjoy having several projects going at once and switching whenever inspiration hits.',
        agreeZodiac: { gemini: 2.5, aquarius: 2.1, sagittarius: 1.9, leo: 1.6 },
        disagreeZodiac: { taurus: 2.3, scorpio: 2.0, capricorn: 2.0 } },
      { id: 49, axis: 'JP', pole: 'J', weight: 1.0, facet: 'Reliable Commitments',
        text: 'Last-minute changes to plans frustrate me because I have already prepared for them.',
        agreeZodiac: { taurus: 2.4, virgo: 2.1, capricorn: 2.0, cancer: 1.8 },
        disagreeZodiac: { gemini: 2.2, sagittarius: 2.2, aries: 1.9 } },
      { id: 50, axis: 'JP', pole: 'P', weight: 1.0, facet: 'Flexible Rules',
        text: 'I treat most rules and deadlines as flexible guidelines, not fixed walls.',
        agreeZodiac: { aquarius: 2.4, sagittarius: 2.3, pisces: 2.0, aries: 1.8 },
        disagreeZodiac: { capricorn: 2.5, virgo: 2.3, taurus: 2.0 } }
    ];

    // -------------------------------------------------------------------------
    // 4b. INTERLEAVED ADMINISTRATION ORDER
    // Following IPIP/open-psychometrics guidance, items from different scales
    // are mixed and alternate poles so response sets cannot build up in a run.
    // The order stores indices into QUESTIONS; answers still stay aligned.
    // -------------------------------------------------------------------------
    const QUIZ_ORDER = (() => {
      const axes = ['EI', 'NS', 'TF', 'JP'];
      const positivePole = { EI: 'E', NS: 'N', TF: 'T', JP: 'J' };
      const queues = {};

      axes.forEach(axis => {
        const positive = [];
        const negative = [];
        QUESTIONS.forEach((q, index) => {
          if (q.axis !== axis) return;
          (q.pole === positivePole[axis] ? positive : negative).push(index);
        });

        const mixed = [];
        while (positive.length || negative.length) {
          if (positive.length) mixed.push(positive.shift());
          if (negative.length) mixed.push(negative.shift());
        }
        queues[axis] = mixed;
      });

      const order = [];
      for (let round = 0; order.length < QUESTIONS.length; round++) {
        axes.forEach(axis => {
          if (queues[axis][round] !== undefined) order.push(queues[axis][round]);
        });
      }
      return order;
    })();

    // -------------------------------------------------------------------------
    // 5. ALL 16 PERSONALITY PROFILES IN WARM, EVERYDAY LANGUAGE
    // -------------------------------------------------------------------------
    const MBTI_PROFILES = {
      INTJ: {
        title: 'The Strategic Architect', group: 'Analyst',
        tagline: 'Independent planner who spots patterns early and builds clear long-term systems.',
        summary: 'You are a quiet, forward-looking planner who likes to understand how everything fits together. Rather than following the crowd, you trust your own research, spot flaws in sloppy systems, and map out step-by-step ways to turn big ideas into reality.',
        strengths: ['Seeing the big picture years ahead of others', 'Thinking independently without needing constant approval', 'Turning complex problems into clean, workable plans'],
        blindSpots: ['Getting frustrated when others move slowly or repeat mistakes', 'Forgetting to share warm encouragement out loud', 'Over-analyzing people instead of asking how they feel'],
        environments: ['Strategy, systems design, or long-range planning', 'Quiet, autonomous roles with high trust', 'Solving tough puzzles where logic matters most']
      },
      INTP: {
        title: 'The Precision Logician', group: 'Analyst',
        tagline: 'Curious thinker who loves taking ideas apart to see how they truly work.',
        summary: 'You have an endlessly curious mind that loves figuring out the root cause behind everything. You value honesty, clear logic, and original thinking, and you feel most alive when exploring fascinating theories or solving tricky puzzles on your own terms.',
        strengths: ['Spotting logical gaps that almost everyone else misses', 'Coming up with original, out-of-the-box explanations', 'Staying calm and objective during complicated debates'],
        blindSpots: ['Spending so long researching that you delay finishing', 'Putting off routine paperwork or daily chores', 'Missing subtle emotional cues in conversations'],
        environments: ['Research, engineering, analysis, or writing', 'Flexible schedules with room to explore ideas', 'Teams that reward smart questions over office politics']
      },
      ENTJ: {
        title: 'The Sovereign Commander', group: 'Analyst',
        tagline: 'Decisive organizer who turns bold visions into real-world results.',
        summary: 'You are a natural organizer and leader who sees what needs to happen and steps up to make it real. You enjoy ambitious goals, clear accountability, and moving fast—and people often look to you when a group needs direction and momentum.',
        strengths: ['Making tough decisions quickly and confidently', 'Organizing people and resources toward big goals', 'Staying strong and focused during high-pressure moments'],
        blindSpots: ['Pushing teammates too hard without checking their energy', 'Growing impatient with slow, emotional discussions', 'Finding it hard to truly relax and switch off work mode'],
        environments: ['Leadership, entrepreneurship, or operations', 'Fast-moving projects with clear measurable wins', 'Roles where you have authority to fix broken processes']
      },
      ENTP: {
        title: 'The Catalyst Innovator', group: 'Analyst',
        tagline: 'Quick-witted idea generator who loves testing boundaries and sparking debate.',
        summary: 'You are energetic, clever, and endlessly inventive. You love questioning old habits, tossing around fresh ideas, and debating different angles just to see what holds up—bringing spark and momentum wherever things have grown stale.',
        strengths: ['Generating creative solutions in seconds', 'Seeing opportunities where others only see roadblocks', 'Persuading people through sharp humor and logic'],
        blindSpots: ['Losing interest once an exciting idea becomes routine work', 'Arguing the opposite side just for fun at sensitive moments', 'Starting too many projects at once'],
        environments: ['Brainstorming, startups, consulting, or creative direction', 'Dynamic spaces where no two days look the same', 'Collaborative teams that enjoy lively debate']
      },
      INFJ: {
        title: 'The Insightful Oracle', group: 'Diplomat',
        tagline: 'Thoughtful listener who reads people deeply and cares about meaningful purpose.',
        summary: 'You combine quiet intuition with genuine care for people. You often sense what someone is really feeling before they say a word, and you are driven by a desire to make a lasting, positive difference in the lives around you.',
        strengths: ['Understanding people’s true motives and unspoken feelings', 'Connecting deep idealism with thoughtful planning', 'Offering calm, insightful advice when friends feel lost'],
        blindSpots: ['Taking on other people’s stress until you feel drained', 'Holding yourself to impossibly high standards', 'Quietly pulling away when your core values are crossed'],
        environments: ['Counseling, writing, teaching, or human-centered design', 'Purpose-driven work with depth and integrity', 'Calm spaces with meaningful one-on-one connection']
      },
      INFP: {
        title: 'The Idealistic Alchemist', group: 'Diplomat',
        tagline: 'Creative, heart-led individual guided by authenticity and deep personal values.',
        summary: 'You live by a strong inner compass of what feels right, true, and meaningful. You have a vivid imagination, deep empathy for underdogs, and a gift for expressing complex emotions through words, art, or thoughtful kindness.',
        strengths: ['Staying true to your values even under pressure', 'Deep empathy and non-judgmental listening', 'Rich creative imagination and personal expression'],
        blindSpots: ['Taking harsh criticism deeply to heart', 'Putting off boring, repetitive tasks until the last minute', 'Idealizing how things could be instead of dealing with limits'],
        environments: ['Creative arts, storytelling, advocacy, or mentoring', 'Supportive workplaces that respect individuality', 'Roles where helping people matters more than rigid rules']
      },
      ENFJ: {
        title: 'The Inspiring Protagonist', group: 'Diplomat',
        tagline: 'Warm, encouraging leader who brings people together around shared purpose.',
        summary: 'You have a natural gift for reading a room, lifting people’s spirits, and helping others see the best in themselves. You thrive when uniting a group toward a meaningful goal and making sure everyone feels heard along the way.',
        strengths: ['Inspiring and motivating groups with genuine warmth', 'Sensing group morale and resolving tension early', 'Communicating clearly and persuasively'],
        blindSpots: ['Over-committing your time to help everyone else', 'Feeling hurt when someone dislikes your decisions', 'Neglecting your own rest while caring for others'],
        environments: ['Team leadership, coaching, education, or community building', 'People-first organizations with shared mission', 'Collaborative spaces built on trust and communication']
      },
      ENFP: {
        title: 'The Radiant Explorer', group: 'Diplomat',
        tagline: 'Enthusiastic connector who sees magic in new ideas and genuine human bonds.',
        summary: 'You bring warmth, curiosity, and contagious energy wherever you go. You love discovering new possibilities, connecting with people from all walks of life, and turning everyday moments into inspiring stories.',
        strengths: ['Sparking excitement and fresh ideas in any group', 'Making people feel genuinely welcomed and understood', 'Adapting quickly when plans take an unexpected turn'],
        blindSpots: ['Struggling to stick with dry, repetitive routines', 'Saying yes to too many exciting opportunities at once', 'Feeling restless when micromanaged'],
        environments: ['Creative storytelling, brand building, outreach, or workshops', 'Open, collaborative cultures with high freedom', 'Variety-rich work centered on people and ideas']
      },
      ISTJ: {
        title: 'The Precision Logistician', group: 'Sentinel',
        tagline: 'Dependable organizer who values honesty, order, and keeping every promise.',
        summary: 'You are steady, practical, and deeply reliable. When you say you will do something, people know it will get done right and on time—you value clear facts, proven methods, and honest hard work over flashy shortcuts.',
        strengths: ['Rock-solid dependability and follow-through', 'Noticing factual details and keeping systems orderly', 'Staying calm and practical during emergencies'],
        blindSpots: ['Skepticism toward sudden, untested changes', 'Taking on too much responsibility without asking for help', 'Keeping appreciation quiet instead of saying it out loud'],
        environments: ['Operations, finance, quality assurance, or administration', 'Clear expectations, steady routines, and fair rules', 'Teams that reward accuracy and reliability']
      },
      ISFJ: {
        title: 'The Devoted Defender', group: 'Sentinel',
        tagline: 'Attentive, caring protector who remembers the details that make people feel valued.',
        summary: 'You are warm, observant, and quietly dedicated to the people you care about. You notice the small practical things others overlook, follow through faithfully on your commitments, and create a sense of safety and stability wherever you are.',
        strengths: ['Remembering thoughtful details about people you care for', 'Steady, patient loyalty through thick and thin', 'Keeping homes, teams, and projects running smoothly'],
        blindSpots: ['Saying yes when you really need to set a boundary', 'Feeling unsettled by sudden, last-minute surprises', 'Keeping stress bottled up rather than asking for support'],
        environments: ['Healthcare, education, customer care, or project support', 'Warm, respectful teams with clear expectations', 'Roles where practical kindness makes a daily difference']
      },
      ESTJ: {
        title: 'The Executive Director', group: 'Sentinel',
        tagline: 'Direct, results-driven organizer who brings clear standards and momentum.',
        summary: 'You like clarity, structure, and getting real results. You naturally step in to organize messy situations, set fair ground rules, and keep everyone moving forward so projects finish on schedule.',
        strengths: ['Turning chaotic plans into clear, actionable steps', 'Leading directly with clear expectations and fairness', 'High energy and follow-through on real-world goals'],
        blindSpots: ['Pushing others to follow your exact method too quickly', 'Dismissing abstract ideas before hearing them out', 'Finding it hard to relax when tasks remain unfinished'],
        environments: ['Management, logistics, operations, or law', 'Structured organizations that value accountability', 'Roles with clear goals and tangible outcomes']
      },
      ESFJ: {
        title: 'The Harmonious Consul', group: 'Sentinel',
        tagline: 'Warm, socially attentive host who builds welcoming, cooperative communities.',
        summary: 'You care deeply about harmony, cooperation, and making sure people feel included. You have a gift for bringing folks together, organizing smooth gatherings, and offering practical help the moment someone needs a hand.',
        strengths: ['Building strong, supportive social and team bonds', 'Organizing events and routines that run seamlessly', 'Communicating warmth and shared values clearly'],
        blindSpots: ['Taking interpersonal tension or criticism personally', 'Worrying too much about what everyone else thinks', 'Putting everyone else’s schedule ahead of your own'],
        environments: ['Hospitality, people operations, education, or community leadership', 'Friendly, team-oriented workplaces with clear traditions', 'Roles centered on helping and coordinating people']
      },
      ISTP: {
        title: 'The Tactical Virtuoso', group: 'Explorer',
        tagline: 'Cool-headed troubleshooter who masters tools, systems, and real-time challenges.',
        summary: 'You are calm, observant, and fiercely independent. Rather than talking endlessly about theories, you prefer rolling up your sleeves, figuring out how things actually work, and fixing problems cleanly with zero wasted effort.',
        strengths: ['Staying cool and practical when things go wrong', 'Quick hands-on mastery of tools, tech, or mechanics', 'Solving problems efficiently without unnecessary drama'],
        blindSpots: ['Keeping feelings private even with close friends', 'Getting bored quickly by rigid, repetitive rules', 'Making sudden solo moves without updating others'],
        environments: ['Engineering, craftsmanship, technical troubleshooting, or field work', 'High-autonomy roles with hands-on problem solving', 'Flexible spaces free from heavy bureaucracy']
      },
      ISFP: {
        title: 'The Aesthetic Composer', group: 'Explorer',
        tagline: 'Gentle, observant creator who lives authentically in the present moment.',
        summary: 'You experience life deeply through your senses and personal values. You are calm, non-judgmental, and quietly creative—preferring to show who you are through thoughtful actions, style, or craft rather than loud speeches.',
        strengths: ['Strong eye for beauty, design, and sensory detail', 'Calm, accepting presence that puts others at ease', 'Staying authentic and adaptable in the moment'],
        blindSpots: ['Avoiding tough conversations until frustration builds up', 'Disliking rigid, long-term schedules', 'Downplaying your own talents and achievements'],
        environments: ['Design, music, photography, craft, or wellness', 'Kind, low-pressure spaces with creative freedom', 'Hands-on work aligned with your personal values']
      },
      ESTP: {
        title: 'The Dynamic Dynamo', group: 'Explorer',
        tagline: 'Sharp-eyed, action-first realist who thrives in fast-moving situations.',
        summary: 'You are energetic, observant, and quick on your feet. You read what is happening in the moment better than almost anyone, enjoy calculated risks, and prefer jumping straight into action over sitting in long meetings.',
        strengths: ['Fast thinking and bold action under pressure', 'Reading people and situations instantly in real time', 'Bringing energy, humor, and momentum to any group'],
        blindSpots: ['Getting impatient with slow, theoretical planning', 'Chasing excitement over steady long-term follow-through', 'Speaking bluntly before weighing sensitive feelings'],
        environments: ['Sales, entrepreneurship, live events, sports, or crisis response', 'Fast-paced arenas with immediate feedback', 'Roles that reward boldness and street smarts']
      },
      ESFP: {
        title: 'The Magnetic Performer', group: 'Explorer',
        tagline: 'Vibrant, generous enthusiast who brings warmth and joy into every room.',
        summary: 'You love life, people, and shared experiences. You have a natural warmth that draws others in, a great eye for style and atmosphere, and a gift for helping everyone around you enjoy the present moment.',
        strengths: ['Lifting the mood of any room with genuine warmth', 'Practical generosity and quick adaptability', 'Strong sense for aesthetics, people, and timing'],
        blindSpots: ['Putting off dry spreadsheets or long-term planning', 'Feeling drained by isolated, quiet desk routines', 'Avoiding uncomfortable conflict when possible'],
        environments: ['Entertainment, hospitality, design, coaching, or client relations', 'Lively, people-centered spaces with variety', 'Teams that celebrate warmth and spontaneity']
      }
    };

    // -------------------------------------------------------------------------
    // 6. APPLICATION STATE & RACE-CONDITION-SAFE TIMER CONTROL
    // -------------------------------------------------------------------------
    let state = {
      subjectName: '',
      currentIndex: 0,
      answers: new Array(QUESTIONS.length).fill(null),
      advanceTimer: null,
      isComposing: false,
      demoCycleIndex: 0,
      reportPlainText: ''
    };

    const DEMO_PRESETS = [
      { name: 'Alex • Strategic Visionary', bias: { E: -1, N: 1, T: 1, J: 1 }, neutralRate: 0.04 },
      { name: 'Maya • Warm Empath',         bias: { E: 1,  N: 1, T: -1, J: -1 }, neutralRate: 0.12 },
      { name: 'Liam • Steady Tactician',    bias: { E: -1, N: -1, T: 1, J: 1 }, neutralRate: 0.08 },
      { name: 'Chloe • Idea Catalyst',      bias: { E: 1,  N: 1, T: 1, J: -1 }, neutralRate: 0.18 },
      { name: 'Noah • Balanced Explorer',   bias: { E: -1, N: 1, T: -1, J: 1 }, neutralRate: 0.48 }
    ];

    window.onload = function () {
      // Default strictly to Light Archival Paper Mode on load
      applyTheme('light');

      const nameInput = document.getElementById('subject-name');
      nameInput.addEventListener('compositionstart', () => { state.isComposing = true; });
      nameInput.addEventListener('compositionend', () => { state.isComposing = false; });
      bindKeyboardShortcuts();
    };

    function clearPendingAdvance() {
      if (state.advanceTimer !== null) {
        clearTimeout(state.advanceTimer);
        state.advanceTimer = null;
      }
    }

    // -------------------------------------------------------------------------
    // 7. ASSESSMENT FLOW & KEYBOARD CONTROLS
    // -------------------------------------------------------------------------
    function startAssessment() {
      clearPendingAdvance();
      const rawName = document.getElementById('subject-name').value.trim();
      state.subjectName = rawName || 'Anonymous';
      state.currentIndex = 0;
      state.answers = new Array(QUESTIONS.length).fill(null);
      state.reportPlainText = '';

      showScreen('screen-quiz');
      document.getElementById('nav-reset-btn').classList.remove('hidden');
      renderQuestion(false);
    }

    function renderQuestion(animate = true) {
      const q = QUESTIONS[QUIZ_ORDER[state.currentIndex]];
      const total = QUESTIONS.length;
      const num = state.currentIndex + 1;
      const pct = Math.round((num / total) * 100);

      document.getElementById('quiz-pct').textContent = `${pct}% complete`;
      document.getElementById('quiz-progress-fill').style.width = `${pct}%`;

      const bar = document.getElementById('quiz-progressbar');
      bar.setAttribute('aria-valuenow', String(pct));
      bar.setAttribute('aria-valuetext', `${pct}% complete`);

      const axisLabels = {
        EI: 'Social Energy',
        NS: 'How You Think',
        TF: 'How You Decide',
        JP: 'How You Plan'
      };
      document.getElementById('quiz-axis-tag').textContent = axisLabels[q.axis];
      document.getElementById('question-facet').textContent = q.facet;
      document.getElementById('question-text').textContent = q.text;

      updateOptionStates(state.answers[QUIZ_ORDER[state.currentIndex]]);

      document.getElementById('btn-prev').disabled = state.currentIndex === 0;

      if (animate) {
        const card = document.getElementById('question-card');
        card.classList.remove('item-transition');
        void card.offsetWidth;
        card.classList.add('item-transition');
      }
    }

    function updateOptionStates(val) {
      const map = {
        2: 'opt-sagree',
        1: 'opt-agree',
        0: 'opt-neutral',
        '-1': 'opt-disagree',
        '-2': 'opt-sdisagree'
      };
      ['opt-sagree', 'opt-agree', 'opt-neutral', 'opt-disagree', 'opt-sdisagree'].forEach(id => {
        document.getElementById(id).setAttribute('aria-pressed', 'false');
      });
      if (val !== null && map[val] !== undefined) {
        document.getElementById(map[val]).setAttribute('aria-pressed', 'true');
      }
    }

    function handleOptionClick(val) {
      clearPendingAdvance();

      const targetIndex = state.currentIndex;
      const targetQuestionIndex = QUIZ_ORDER[targetIndex];
      state.answers[targetQuestionIndex] = val;
      updateOptionStates(val);

      state.advanceTimer = setTimeout(() => {
        state.advanceTimer = null;
        if (targetIndex < QUESTIONS.length - 1) {
          state.currentIndex = targetIndex + 1;
          renderQuestion(true);
        } else {
          computeAndRenderReport();
        }
      }, 145);
    }

    function goPrevQuestion() {
      clearPendingAdvance();
      if (state.currentIndex === 0) return;
      state.currentIndex--;
      renderQuestion(true);
    }

    function quickDemoFill() {
      clearPendingAdvance();
      const preset = DEMO_PRESETS[state.demoCycleIndex % DEMO_PRESETS.length];
      state.demoCycleIndex++;

      const rawName = document.getElementById('subject-name').value.trim();
      state.subjectName = rawName || preset.name;

      state.answers = QUESTIONS.map((q) => {
        if (Math.random() < preset.neutralRate) return 0;
        let dir = 1;
        if (q.axis === 'EI') dir = (q.pole === 'E' ? preset.bias.E : -preset.bias.E);
        if (q.axis === 'NS') dir = (q.pole === 'N' ? preset.bias.N : -preset.bias.N);
        if (q.axis === 'TF') dir = (q.pole === 'T' ? preset.bias.T : -preset.bias.T);
        if (q.axis === 'JP') dir = (q.pole === 'J' ? preset.bias.J : -preset.bias.J);
        const direction = Math.random() < 0.88 ? dir : -dir;
        return direction * (Math.random() < 0.65 ? 2 : 1);
      });

      document.getElementById('nav-reset-btn').classList.remove('hidden');
      showToast('Demo answers generated');
      computeAndRenderReport();
    }

    function bindKeyboardShortcuts() {
      document.addEventListener('keydown', (e) => {
        if (state.isComposing || e.isComposing) return;
        if (e.ctrlKey || e.metaKey || e.altKey) return;

        const onStart = !document.getElementById('screen-start').classList.contains('hidden');
        const onQuiz = !document.getElementById('screen-quiz').classList.contains('hidden');
        const targetTag = e.target && e.target.tagName;

        // Let native button activation (Begin / Demo / Theme) win over the Enter shortcut.
        if (onStart && e.key === 'Enter' && targetTag !== 'BUTTON') {
          e.preventDefault();
          startAssessment();
          return;
        }

        if (onQuiz) {
          const keyAnswers = { '1': 2, '2': 1, '3': 0, '4': -1, '5': -2 };
          if (keyAnswers[e.key] !== undefined) {
            e.preventDefault();
            handleOptionClick(keyAnswers[e.key]);
          } else if (e.key === 'ArrowLeft' || e.key === 'Backspace') {
            e.preventDefault();
            goPrevQuestion();
          }
        }
      });
    }

    // -------------------------------------------------------------------------
    // 8. SCORING ENGINE + PLAIN-ENGLISH DOSSIER GENERATOR
    // -------------------------------------------------------------------------
    function computeAndRenderReport() {
      const raw = { E: 0, I: 0, N: 0, S: 0, T: 0, F: 0, J: 0, P: 0 };
      const opp = { E: 'I', I: 'E', N: 'S', S: 'N', T: 'F', F: 'T', J: 'P', P: 'J' };

      const zodiacScores = {};
      const zodiacMaxPossible = {};
      Object.keys(ZODIAC_DATA).forEach(sign => {
        zodiacScores[sign] = 0;
        zodiacMaxPossible[sign] = 0;
      });

      let decisiveStrength = 0;
      let totalWeight = 0;

      QUESTIONS.forEach((q, idx) => {
        const ans = state.answers[idx] !== null ? state.answers[idx] : 0;
        const weighted = ans * q.weight;

        totalWeight += 2 * q.weight;
        decisiveStrength += Math.abs(weighted);

        if (weighted > 0) {
          raw[q.pole] += weighted;
        } else if (weighted < 0) {
          raw[opp[q.pole]] += -weighted;
        }

        Object.keys(ZODIAC_DATA).forEach(sign => {
          const wAgree = q.agreeZodiac[sign] || 0;
          const wDisagree = q.disagreeZodiac[sign] || 0;
          const peakForItem = Math.max(wAgree, wDisagree);
          zodiacMaxPossible[sign] += peakForItem;

          if (ans === 0) {
            zodiacScores[sign] += peakForItem * 0.35;
          } else {
            const strength = Math.abs(ans) / 2;
            zodiacScores[sign] += (ans > 0 ? wAgree : wDisagree) * strength;
          }
        });
      });

      function resolveAxis(poleA, poleB) {
        const sum = raw[poleA] + raw[poleB];
        if (sum <= 0) {
          return { winner: poleA, pctA: 50, pctB: 50, margin: 0 };
        }
        let pctA = Math.round((raw[poleA] / sum) * 100);
        if (pctA === 50) pctA = raw[poleA] >= raw[poleB] ? 51 : 49;
        const pctB = 100 - pctA;
        return {
          winner: pctA >= pctB ? poleA : poleB,
          pctA,
          pctB,
          margin: Math.abs(pctA - pctB)
        };
      }

      const ei = resolveAxis('E', 'I');
      const ns = resolveAxis('N', 'S');
      const tf = resolveAxis('T', 'F');
      const jp = resolveAxis('J', 'P');

      const mbtiCode = `${ei.winner}${ns.winner}${tf.winner}${jp.winner}`;
      const profile = MBTI_PROFILES[mbtiCode];

      const rankedZodiacs = Object.keys(ZODIAC_DATA).map(key => {
        const ratio = zodiacMaxPossible[key] > 0
          ? zodiacScores[key] / zodiacMaxPossible[key]
          : 0;
        // Neutral answers sit at a 0.35 baseline, so map that to 50% and a
        // perfectly strong pattern to 96% instead of inflating every score.
        const confidence = Math.min(96, Math.max(50, Math.round(50 + ((ratio - 0.35) / 0.65) * 46)));
        return {
          key,
          ...ZODIAC_DATA[key],
          ratio,
          confidence
        };
      }).sort((a, b) => b.ratio - a.ratio);

      const primaryZodiac = rankedZodiacs[0];
      const runnerUpZodiac = rankedZodiacs[1];

      // Composite Score (0 - 100) for Class A to SSS.
      // Decisiveness rewards strong answers; consistency checks whether items
      // within each axis actually point toward the same pole.
      const positivePole = { EI: 'E', NS: 'N', TF: 'T', JP: 'J' };
      const axisWinners = { EI: ei.winner, NS: ns.winner, TF: tf.winner, JP: jp.winner };
      const axisConsistency = {
        EI: { score: 0, max: 0 },
        NS: { score: 0, max: 0 },
        TF: { score: 0, max: 0 },
        JP: { score: 0, max: 0 }
      };

      QUESTIONS.forEach((q, idx) => {
        const ans = state.answers[idx] !== null ? state.answers[idx] : 0;
        const itemSign = q.pole === positivePole[q.axis] ? 1 : -1;
        const winnerSign = axisWinners[q.axis] === positivePole[q.axis] ? 1 : -1;
        axisConsistency[q.axis].score += (ans * itemSign * winnerSign) * q.weight;
        axisConsistency[q.axis].max += 2 * q.weight;
      });

      const consistencyPct = ['EI', 'NS', 'TF', 'JP'].reduce((total, axis) => {
        const { score, max } = axisConsistency[axis];
        return total + (max > 0 ? Math.max(0, Math.min(1, score / max)) : 0);
      }, 0) / 4;

      const decisivenessPct = totalWeight > 0 ? decisiveStrength / totalWeight : 0;
      const clarityPoints = Math.round((decisivenessPct * 30) + (consistencyPct * 45)); // max 75

      const separationBonus = Math.min(6, Math.round((primaryZodiac.ratio - runnerUpZodiac.ratio) * 60));
      const coherencePoints = Math.min(25, Math.round(primaryZodiac.ratio * 21) + separationBonus); // max 25

      const compositeScore = Math.min(100, clarityPoints + coherencePoints);

      let tier = {
        rank: 'A',
        css: 'stamp-A',
        label: 'Flexible & Balanced',
        desc: 'Your answers were often neutral or mixed, which means you adapt easily to different situations instead of locking into one rigid habit. Use the type below as a starting point rather than a fixed label.'
      };

      if (compositeScore >= 95) {
        tier = {
          rank: 'SSS',
          css: 'stamp-SSS',
          label: 'Ultra-Rare Clarity',
          desc: 'Almost every single answer pointed in one unmistakable direction, giving you an ultra-rare, crystal-clear personality and zodiac match.'
        };
      } else if (compositeScore >= 88) {
        tier = {
          rank: 'SS',
          css: 'stamp-SS',
          label: 'Standout Profile',
          desc: 'You answered decisively with very few neutral picks, showing strong self-awareness and a remarkably clear personality pattern.'
        };
      } else if (compositeScore >= 80) {
        tier = {
          rank: 'S',
          css: 'stamp-S',
          label: 'Clear & Distinct',
          desc: 'Your preferences are well-defined across all four traits and line up cleanly with your guessed zodiac sign.'
        };
      } else if (compositeScore >= 70) {
        tier = {
          rank: 'AAA',
          css: 'stamp-AAA',
          label: 'Strong Core Traits',
          desc: 'You have clear core habits while keeping enough flexibility to adjust when life calls for a different approach.'
        };
      } else if (compositeScore >= 60) {
        tier = {
          rank: 'AA',
          css: 'stamp-AA',
          label: 'Grounded & Steady',
          desc: 'You lean toward clear natural habits while staying open-minded on several middle-ground questions.'
        };
      }

      // -----------------------------------------------------------------------
      // POPULATE PLAIN-ENGLISH DOSSIER
      // -----------------------------------------------------------------------
      document.getElementById('rep-subject').textContent = state.subjectName;
      document.getElementById('rep-mbti').textContent = mbtiCode;
      document.getElementById('rep-group').textContent = profile.group;
      document.getElementById('rep-title').textContent = profile.title;
      document.getElementById('rep-tagline').textContent = profile.tagline;
      document.getElementById('rep-summary').textContent = profile.summary;

      // Inferred Zodiac
      document.getElementById('rep-zodiac-svg').innerHTML = ZODIAC_SVGS[primaryZodiac.key];
      document.getElementById('rep-zodiac-name').textContent = primaryZodiac.name;
      document.getElementById('rep-zodiac-confidence').textContent = `${primaryZodiac.confidence}% match`;
      document.getElementById('rep-zodiac-element').textContent = `${primaryZodiac.element} sign`;
      document.getElementById('rep-zodiac-runnerup').textContent = `${runnerUpZodiac.name} (${runnerUpZodiac.confidence}%)`;

      // Class Rank Stamp
      const tierCard = document.getElementById('rep-tier-card');
      tierCard.className = `${tier.css} w-full md:w-auto min-w-[148px] px-4 py-3.5 rounded-[3px] text-center space-y-1`;
      document.getElementById('rep-tier-rank').textContent = tier.rank;
      document.getElementById('rep-tier-label').textContent = tier.label;
      document.getElementById('rep-composite-score').textContent = String(compositeScore);

      // Why We Guessed Zodiac & Class Rank
      document.getElementById('rep-why-zodiac-title').textContent = primaryZodiac.name;
      document.getElementById('rep-why-zodiac-text').textContent =
        `${primaryZodiac.whyText} In particular, your answers highlighted ${primaryZodiac.clues}.`;
      document.getElementById('rep-synthesis-text').textContent =
        `Put together, your ${mbtiCode} (${profile.title}) side and your strong ${primaryZodiac.name} habits reinforce each other. ${profile.tagline} At the same time, your answers highlighted ${primaryZodiac.clues}.`;

      document.getElementById('rep-why-rank-title').textContent = tier.rank;
      document.getElementById('rep-tier-desc').textContent = tier.desc;
      document.getElementById('rep-clarity-val').textContent = `${clarityPoints} / 75 pts`;
      document.getElementById('rep-coherence-val').textContent = `${coherencePoints} / 25 pts`;

      // 4 Core Traits (Plain-English labels + clear human descriptions)
      const axes = [
        {
          title: 'Social Energy',
          lCode: 'E', lName: 'Extraverted', lPct: ei.pctA,
          rCode: 'I', rName: 'Introverted', rPct: ei.pctB,
          win: ei.winner,
          explain: ei.winner === 'E'
            ? 'You gain energy from lively conversation, shared momentum, and being around people.'
            : 'You recharge best in quiet spaces and prefer thinking things through before speaking up.'
        },
        {
          title: 'How You Think',
          lCode: 'N', lName: 'Intuitive', lPct: ns.pctA,
          rCode: 'S', rName: 'Practical', rPct: ns.pctB,
          win: ns.winner,
          explain: ns.winner === 'N'
            ? 'You focus on big-picture patterns, future possibilities, and reading between the lines.'
            : 'You trust concrete facts, hands-on experience, and what works right now in real life.'
        },
        {
          title: 'How You Decide',
          lCode: 'T', lName: 'Logical', lPct: tf.pctA,
          rCode: 'F', rName: 'Empathetic', rPct: tf.pctB,
          win: tf.winner,
          explain: tf.winner === 'T'
            ? 'You weigh objective fairness, cause-and-effect, and honest truth first when making choices.'
            : 'You weigh personal values, harmony, and how a choice will affect people’s feelings.'
        },
        {
          title: 'How You Plan',
          lCode: 'J', lName: 'Structured', lPct: jp.pctA,
          rCode: 'P', rName: 'Flexible', rPct: jp.pctB,
          win: jp.winner,
          explain: jp.winner === 'J'
            ? 'You feel clearest with settled plans, organized lists, and finishing tasks ahead of schedule.'
            : 'You prefer keeping options open, adapting on the fly, and following bursts of curiosity.'
        }
      ];

      document.getElementById('rep-axes-grid').innerHTML = axes.map(ax => {
        const leftWins = ax.win === ax.lCode;
        return `
          <div class="space-y-2 pb-4 hairline-b">
            <div class="flex items-baseline justify-between text-xs">
              <span class="font-mono ink-secondary">${ax.title}</span>
              <span class="font-mono ink-accent font-medium">${leftWins ? ax.lName : ax.rName}</span>
            </div>
            <div class="flex items-center justify-between text-xs font-mono tabular-nums">
              <span class="${leftWins ? 'ink-primary font-semibold' : 'ink-muted'}">${ax.lName} (${ax.lCode}) ${ax.lPct}%</span>
              <span class="${!leftWins ? 'ink-primary font-semibold' : 'ink-muted'}">${ax.rPct}% ${ax.rName} (${ax.rCode})</span>
            </div>
            <div class="axis-bar-track w-full h-[3px] flex overflow-hidden">
              <div class="axis-bar-fill ${leftWins ? 'is-accent' : 'is-muted'}" style="width: ${ax.lPct}%;"></div>
              <div class="axis-bar-fill ${!leftWins ? 'is-accent' : 'is-muted'}" style="width: ${ax.rPct}%;"></div>
            </div>
            <p class="text-xs ink-secondary leading-relaxed pt-0.5">${ax.explain}</p>
          </div>
        `;
      }).join('');

      const renderList = (elId, items) => {
        document.getElementById(elId).innerHTML = items.map(t =>
          `<li class="flex items-start gap-2.5"><span class="ink-accent font-mono select-none" aria-hidden="true">—</span><span>${t}</span></li>`
        ).join('');
      };
      renderList('rep-strengths', profile.strengths);
      renderList('rep-blindspots', profile.blindSpots);
      renderList('rep-environments', profile.environments);

      state.reportPlainText = [
        `AETHERTYPE — PERSONALITY & ZODIAC DOSSIER`,
        `Prepared for: ${state.subjectName}`,
        `Personality Type: ${mbtiCode} — ${profile.title} (${profile.group})`,
        `Guessed Zodiac Sign: ${primaryZodiac.name} (${primaryZodiac.confidence}% match • ${primaryZodiac.element})`,
        `Second Closest Sign: ${runnerUpZodiac.name} (${runnerUpZodiac.confidence}%)`,
        `Class Rank: Class ${tier.rank} — ${tier.label} (${compositeScore}/100)`,
        `4 Core Traits: Social Energy (E ${ei.pctA}% / I ${ei.pctB}%) | How You Think (N ${ns.pctA}% / S ${ns.pctB}%) | How You Decide (T ${tf.pctA}% / F ${tf.pctB}%) | How You Plan (J ${jp.pctA}% / P ${jp.pctB}%)`,
        `Developed by Harvy Jay (eugene)`
      ].join('\n');

      showScreen('screen-report');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    // -------------------------------------------------------------------------
    // 9. HELPERS
    // -------------------------------------------------------------------------
    function showScreen(id) {
      ['screen-start', 'screen-quiz', 'screen-report'].forEach(s => {
        document.getElementById(s).classList.add('hidden');
      });
      document.getElementById(id).classList.remove('hidden');
    }

    function resetToHome() {
      clearPendingAdvance();
      state.currentIndex = 0;
      state.answers = new Array(QUESTIONS.length).fill(null);
      state.reportPlainText = '';
      document.getElementById('nav-reset-btn').classList.add('hidden');
      showScreen('screen-start');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    async function copyReportSummary() {
      if (!state.reportPlainText) return;

      if (navigator.clipboard && window.isSecureContext) {
        try {
          await navigator.clipboard.writeText(state.reportPlainText);
          showToast('Dossier summary copied to clipboard');
          return;
        } catch (e) {
          // Fall through to the legacy copy path below.
        }
      }

      const ta = document.createElement('textarea');
      ta.value = state.reportPlainText;
      ta.setAttribute('readonly', '');
      ta.style.position = 'fixed';
      ta.style.top = '-1000px';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      ta.setSelectionRange(0, ta.value.length);
      try {
        document.execCommand('copy');
        showToast('Dossier summary copied to clipboard');
      } catch (e) {
        showToast('Unable to copy automatically');
      }
      document.body.removeChild(ta);
    }

    let toastTimer;
    function showToast(msg) {
      const box = document.getElementById('toast-box');
      document.getElementById('toast-message').textContent = msg;
      box.classList.remove('translate-y-16', 'opacity-0');
      clearTimeout(toastTimer);
      toastTimer = setTimeout(() => {
        box.classList.add('translate-y-16', 'opacity-0');
      }, 2400);
    }

    // -------------------------------------------------------------------------
    // 10. DOSSIER EXPORT — DIRECT PNG / PDF DOWNLOADS (NO PRINT DIALOG)
    // -------------------------------------------------------------------------
    let exportBusy = false;

    function setExportBusy(busy) {
      exportBusy = busy;
      document.querySelectorAll('[data-export-btn]').forEach(btn => {
        btn.disabled = busy;
        btn.setAttribute('aria-busy', busy ? 'true' : 'false');
      });
    }

    function exportFileName(extension) {
      const subject = (state.subjectName || 'anonymous')
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, '-')
        .replace(/^-+|-+$/g, '') || 'anonymous';
      const date = new Date().toISOString().slice(0, 10);
      return `aethertype-dossier-${subject}-${date}.${extension}`;
    }

    function buildExportStage() {
      const sourceReport = document.getElementById('screen-report');
      const sourceSheet = sourceReport.querySelector('.specimen-sheet');
      const reportWidth = Math.min(820, Math.ceil(sourceSheet.getBoundingClientRect().width) || 760);

      const reportClone = sourceReport.cloneNode(true);
      reportClone.removeAttribute('id');
      reportClone.classList.remove('view-fade');
      reportClone.querySelectorAll('[id]').forEach(node => node.removeAttribute('id'));
      const toolbar = reportClone.querySelector('.report-toolbar');
      if (toolbar) toolbar.remove();

      const stage = document.createElement('div');
      stage.className = 'export-stage';
      stage.setAttribute('aria-hidden', 'true');
      stage.style.width = `${reportWidth + 60}px`;

      const masthead = document.createElement('div');
      masthead.className = 'export-masthead';
      masthead.innerHTML = `
        <div class="export-kicker">AetherType · Archival Specimen No. 50</div>
        <div class="export-title">Personality &amp; Zodiac Dossier</div>
        <div class="export-meta">Prepared for <strong></strong><span class="export-meta-dot" aria-hidden="true">·</span><span class="export-date"></span></div>
      `;
      masthead.querySelector('strong').textContent = state.subjectName || 'Anonymous';
      masthead.querySelector('.export-date').textContent = new Date().toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'long',
        day: 'numeric'
      });

      const colophon = document.createElement('div');
      colophon.className = 'export-colophon';
      colophon.innerHTML = '<span>AetherType · Personality &amp; Zodiac Dossier</span><span>Developed by Harvy Jay (eugene)</span>';

      stage.appendChild(masthead);
      stage.appendChild(reportClone);
      stage.appendChild(colophon);
      document.body.appendChild(stage);
      return stage;
    }

    async function captureReportCanvas() {
      const stage = buildExportStage();
      try {
        if (document.fonts && document.fonts.ready) {
          try { await document.fonts.ready; } catch (error) { /* fallback fonts are fine */ }
        }
        await new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve)));

        if (typeof window.html2canvas !== 'function') {
          throw new Error('html2canvas-pro failed to load');
        }

        const scale = stage.offsetWidth < 600 ? 3 : 2;
        const stageRect = stage.getBoundingClientRect();
        // End-of-section positions make clean PDF page breaks. A hard pixel
        // slice can cut a paragraph in half; these offsets avoid that.
        const breakOffsets = Array.from(
          stage.querySelectorAll('.export-masthead, .specimen-sheet > *, .export-colophon')
        ).map(node => Math.ceil((node.getBoundingClientRect().bottom - stageRect.top) * scale));

        const canvas = await window.html2canvas(stage, {
          scale,
          backgroundColor: '#F6F4EF',
          useCORS: true,
          logging: false,
          imageTimeout: 15000
        });
        return { canvas, breakOffsets };
      } finally {
        stage.remove();
      }
    }

    function canvasToBlob(canvas) {
      return new Promise((resolve, reject) => {
        canvas.toBlob(blob => {
          if (blob) resolve(blob);
          else reject(new Error('Canvas could not be encoded as PNG'));
        }, 'image/png');
      });
    }

    function downloadBlob(blob, filename) {
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = filename;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(url), 1500);
    }

    async function saveReportAsPng() {
      if (exportBusy) return;
      setExportBusy(true);
      showToast('Preparing dossier PNG…');
      try {
        const { canvas } = await captureReportCanvas();
        const blob = await canvasToBlob(canvas);
        downloadBlob(blob, exportFileName('png'));
        showToast('Dossier PNG saved');
      } catch (error) {
        console.error('PNG export failed', error);
        showToast('Could not save PNG. Please try again.');
      } finally {
        setExportBusy(false);
      }
    }

    function addCanvasToPdf(canvas, pdf, breakOffsets = []) {
      const margin = 10;
      const pageWidth = pdf.internal.pageSize.getWidth();
      const pageHeight = pdf.internal.pageSize.getHeight();
      const contentWidth = pageWidth - margin * 2;
      const contentHeight = pageHeight - margin * 2;
      const pageHeightPx = Math.max(1, Math.floor(canvas.width * (contentHeight / contentWidth)));
      const safeBreaks = breakOffsets
        .filter(value => value > 0 && value < canvas.height)
        .sort((a, b) => a - b);
      let offset = 0;

      while (offset < canvas.height) {
        if (offset > 0) pdf.addPage();
        let sliceHeight = Math.min(pageHeightPx, canvas.height - offset);
        if (offset + sliceHeight < canvas.height) {
          const safeBreak = safeBreaks
            .filter(value => value > offset + 1 && value <= offset + pageHeightPx)
            .pop();
          if (safeBreak) sliceHeight = safeBreak - offset;
        }
        const slice = document.createElement('canvas');
        slice.width = canvas.width;
        slice.height = sliceHeight;
        const ctx = slice.getContext('2d');
        ctx.fillStyle = '#F6F4EF';
        ctx.fillRect(0, 0, slice.width, slice.height);
        ctx.drawImage(canvas, 0, offset, canvas.width, sliceHeight, 0, 0, canvas.width, sliceHeight);
        const renderHeight = sliceHeight * contentWidth / canvas.width;
        pdf.addImage(slice.toDataURL('image/png'), 'PNG', margin, margin, contentWidth, renderHeight);
        offset += sliceHeight;
      }

      const totalPages = pdf.getNumberOfPages();
      for (let page = 1; page <= totalPages; page++) {
        pdf.setPage(page);
        pdf.setFont('helvetica', 'normal');
        pdf.setFontSize(7.5);
        pdf.setTextColor(107, 103, 95);
        pdf.text(
          `AetherType · Dossier · Page ${page} of ${totalPages}`,
          pageWidth / 2,
          pageHeight - 4,
          { align: 'center' }
        );
      }
    }

    async function saveReportAsPdf() {
      if (exportBusy) return;
      setExportBusy(true);
      showToast('Preparing dossier PDF…');
      try {
        const { canvas, breakOffsets } = await captureReportCanvas();
        const JsPDF = window.jspdf && window.jspdf.jsPDF;
        if (typeof JsPDF !== 'function') {
          throw new Error('jsPDF failed to load');
        }
        const pdf = new JsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4', compress: true });
        addCanvasToPdf(canvas, pdf, breakOffsets);
        pdf.save(exportFileName('pdf'));
        showToast('Dossier PDF saved');
      } catch (error) {
        console.error('PDF export failed', error);
        showToast('Could not save PDF. Please try again.');
      } finally {
        setExportBusy(false);
      }
    }
