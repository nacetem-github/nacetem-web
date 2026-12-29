export interface ResearchFeature {
  caption: string;
  overview: { label: string; text: string }[];
  findings: { value: string; label: string; context: string; page: number }[];
  sections: { id: string; heading: string; paragraphs: string[]; source: string; page: number }[];
  disclosure: string;
  reportTitle: string;
  infographicUrl: string;
}

export const cyphercrescentTitle = "NACETEM Independent Assessment Documents CypherCrescent’s Role in Advancing Indigenous Technology and Capacity Development in Nigeria’s Oil and Gas Industry";
export const cyphercrescentSummary = 'NACETEM’s independent assessment examines how CypherCrescent’s SEPAL software supports indigenous engineering capability, operational decision-making and skills development—and what the evidence means for Nigeria’s oil and gas innovation ecosystem.';

// Page links use physical PDF pages in the original 45-page report, including front matter.
export const cyphercrescentFeature: ResearchFeature = {
  caption: 'Illustration of digital technology in oil and gas operations; not a photograph of an assessed CypherCrescent installation.',
  overview: [
    { label: 'Assessment', text: 'Conducted by NACETEM; report dated November 2026.' },
    { label: 'Scope', text: 'The SEPAL suite: Well and Reservoir Management (WRM), Business Forecasting Solutions (BFS) and Enterprise Planning Software (EPS).' },
    { label: 'Approach', text: 'Client surveys, management and technical interviews, academic stakeholder interviews, and documentary review.' },
    { label: 'Survey evidence', text: 'Seven of nine selected client organisations participated: 13 individual responses, comprising 12 for WRM, one for BFS and none for EPS.' },
  ],
  findings: [
    { value: '9 of 12', label: 'WRM respondents reported better technical decision-making', context: '75% reported significant or very significant improvements; these are user-reported outcomes.', page: 24 },
    { value: '10 of 13', label: 'Respondents identified technical knowledge transfer', context: '76.9% selected transfer of technical knowledge and experience as a contribution of engagement.', page: 20 },
    { value: '9 of 13', label: 'Respondents identified training of Nigerian personnel', context: '69.2% selected personnel training. Multiple responses were permitted for capacity-development contributions.', page: 20 },
  ],
  sections: [
    {
      id: 'why-the-assessment-matters', heading: 'Why this assessment matters',
      paragraphs: [
        'The National Centre for Technology Management (NACETEM) has assessed CypherCrescent Limited’s contribution to technological innovation, operational performance and capacity development in Nigeria’s oil and gas industry. Undertaken as the company marks a decade of commercial software deployment, the study documents both the capabilities developed and the challenges involved in sustaining an indigenous engineering technology enterprise.',
        'Its central concern extends beyond software adoption: can locally developed engineering tools strengthen technical decision-making, retain knowledge within Nigeria and help prepare the next generation of industry professionals? The report examines these questions through the company’s SEPAL suite and its relationships with clients and academic institutions.',
      ], source: 'Report: background and context, pp. 1–2', page: 11,
    },
    {
      id: 'scope-and-methodology', heading: 'How NACETEM examined the evidence',
      paragraphs: [
        'The research combined quantitative and qualitative methods. Interviews with company management and technical personnel were considered alongside a survey of client organisations, interviews with an academic consultant and representatives of four tertiary institutions, and a review of company documents, institutional records and published literature. Comparing these sources allowed the researchers to examine areas of agreement and differences across stakeholder accounts.',
        'Nine client organisations were purposively selected because of their continuing use of the software; seven participated. More than one user could respond within each organisation, producing 13 individual responses. Twelve concerned SEPAL WRM, one concerned BFS and none concerned EPS. The evidence therefore offers a substantially stronger basis for assessing WRM than the other products.',
      ], source: 'Report: study design and approach, pp. 3–6', page: 13,
    },
    {
      id: 'indigenous-technology', heading: 'Indigenous technology built around engineering needs',
      paragraphs: [
        'The assessment identifies indigenous software development capability supported by proprietary computational infrastructure and locally developed engineering expertise. It describes SEPAL as bringing together reservoir, wellbore and surface production functions, offering an indigenous option for petroleum engineering workflows that have often depended on imported tools.',
        'Interview evidence describes investment in a computational library developed from first principles and a talent-development model that helps interns and graduate trainees progress into technical roles. Taken together, these findings illustrate the importance of developing and retaining the knowledge needed to build, maintain and adapt technology locally.',
      ], source: 'Report: technological capability and local value creation, pp. 7–13', page: 17,
    },
    {
      id: 'operational-performance', heading: 'Users report improvements in technical decision-making',
      paragraphs: [
        'Among the 12 WRM respondents, 75% reported significant or very significant improvements in technical decision-making. The report associates these benefits with faster access to engineering information, better integration of multidisciplinary data, reservoir surveillance and improved visibility across well and production systems.',
        'All surveyed WRM users rated its functionality as good or excellent. The findings provide evidence of positive user experience within the participating organisations; they should be read as reported outcomes from this study’s sample, rather than an industry-wide performance guarantee. Evidence for BFS remains preliminary because it rests on a single survey response.',
      ], source: 'Report: user ratings and operational performance, pp. 9, 13–15', page: 23,
    },
    {
      id: 'capacity-development', heading: 'Capacity development reaches beyond software deployment',
      paragraphs: [
        'Ten of the 13 respondents identified technical knowledge transfer as a contribution of engagement with CypherCrescent, while nine identified training of Nigerian personnel. Eight identified reduced reliance on foreign technology providers, and eight reported improved ability to maintain, adapt or modify technology. These multiple-response findings point to the role of software deployment as a channel for learning and local capability development.',
        'Academic interviews describe faculty training, curriculum integration, software-enabled laboratory activities, student workshops and mentorship. The study includes perspectives from the Petroleum Training Institute, the Federal University of Petroleum Resources, Effurun, the University of Port Harcourt, and the Centre of Excellence in Geosciences and Petroleum Engineering at the University of Benin.',
        'Institutional accounts also identify internships and emerging employment pathways, although their formalisation varies between institutions. The report recommends more structured arrangements for placements, training and sustained collaboration. Students were not reached directly, so these accounts do not constitute independently tracked graduate employment outcomes.',
      ], source: 'Report: capacity development and skills formation, pp. 15–18', page: 25,
    },
    {
      id: 'industry-and-innovation', heading: 'What the findings mean for industry and Nigeria’s innovation ecosystem',
      paragraphs: [
        'For industry operators, the assessment presents a case for evaluating indigenous engineering solutions on technical capability, practical performance and locally accessible support. For universities and training institutions, it highlights opportunities to connect classroom learning with industry tools, applied research and professional practice.',
        'The report’s recommendations connect these opportunities to the wider innovation environment. They call for stronger technology validation and procurement pathways, improved protection of intellectual property, access to innovation finance, better digital infrastructure in tertiary institutions, and sustained collaboration among government, industry and academia.',
        'The broader implication is that technological self-reliance depends on more than purchasing locally developed software. It also requires the research, skills, institutional relationships and commercial conditions that enable indigenous firms to improve and sustain their technologies. The report recommends further research into CypherCrescent’s wider activities and their contribution to Nigeria’s national innovation system.',
      ], source: 'Report: conclusions, recommendations and further research, pp. 30–33', page: 40,
    },
    {
      id: 'reading-the-evidence', heading: 'Reading the findings in context',
      paragraphs: [
        'This assessment focuses on the SEPAL suite, rather than CypherCrescent’s full portfolio. Its purposively selected client sample is small and concentrated on WRM, so the results should not be generalised to all operators or all SEPAL products. Direct engagement with government stakeholders was unsuccessful; policy-related evidence relied mainly on documents and secondary sources. Student outcomes relied on institutional perspectives and available records.',
        'These boundaries are important to the conversation the report opens: how can Nigeria validate indigenous technologies, deepen their adoption where technically appropriate, and build lasting links between innovation, operational needs and skills development? The full report provides the methods, evidence and recommendations needed to explore those questions in greater detail.',
      ], source: 'Report: limitations and scope, p. 6; further research, p. 33', page: 16,
    },
  ],
  disclosure: 'CypherCrescent Limited sponsored the assessment. The report states that funding did not influence the research process, analysis, interpretation or conclusions, which reflect the research team’s independent assessment of the evidence.',
  reportTitle: 'Assessment of the Contribution of CypherCrescent Limited to Technological Innovation, Operational Performance and Capacity Development in Nigeria’s Oil and Gas Industry',
  infographicUrl: '/uploads/publications/other/cyphercrescent-infographic-2026-with-cover.pdf',
};
