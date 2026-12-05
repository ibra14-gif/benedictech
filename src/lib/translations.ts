// English translations of Benedictech articles and editor picks, keyed by slug.
// Articles without an entry here fall back to the Indonesian text on /en pages.

export type ArticleTranslation = {
  judul: string;
  dek: string;
  isi: string[];
};

export const articleTranslationsEn: Record<string, ArticleTranslation> = {
  "gedung-putih-tetapkan-tenggat-audit-keamanan-ai-enam-lab": {
    "dek": "The six largest AI companies — SpaceX, Google, Meta, Nvidia, OpenAI and Anthropic — must form internal safety teams and hire external auditors by Dec. 31, 2026. Board compliance committees follow on Jan. 31, 2027.",
    "isi": [
      "The White House has set the first deadlines for the six largest artificial intelligence companies in the United States to prove their models are properly overseen. At a meeting on Thursday, Dec. 3, 2026, the Trump administration's AI task force agreed that each company must form an internal safety team and hire an external auditor by Dec. 31, 2026. The agreement is the first step in putting concrete dates on the voluntary safety pact the companies' leaders signed in September.",
      "The six companies bound by the agreement are SpaceX, Google, Meta, Nvidia, OpenAI and Anthropic. The meeting was chaired by Director of National Intelligence Jay Clayton, who leads the task force with four vice chairs. According to the Semafor report that first revealed the deadlines, citing an administration official, the White House later confirmed the meeting and said the companies reaffirmed their commitments to internal safety controls, monitoring teams, external audits and independent board oversight.",
      "The Dec. 31 deadline covers three things: forming an internal safety team, hiring an external auditor to monitor model safety, and publishing a road map and timeline for internal technical controls. A month later, on Jan. 31, 2027, independent committees of each company's board of directors must meet to review compliance with the accord, and minimum standards for internal controls must be in place.",
      "The package continues the White House Accord on Super Intelligence, a roughly 300-word document signed by President Donald Trump and the leaders of the six companies on Sept. 29, 2026. The accord asks each company to run four layers of safeguards: internal controls that watch the models, an internal team that checks whether those controls work, an outside auditor that assesses them, and an independent board committee that oversees the process and makes sure problems get fixed. But the accord set no dates for implementation — the gap the Dec. 3 meeting has now filled.",
      "It is important to note that the agreement remains voluntary and is not legally binding. Semafor and Bloomberg both stress that there are no fines or penalties for companies that miss a deadline; the consequences are reputational. The administration is betting that presidential attention, Clayton's position as chair and peer pressure among rivals are enough to make companies move — an approach that makes public scrutiny, not law enforcement, the main tool.",
      "A number of things remain unclear. Semafor reported that the full definition of the 'critical areas' to be monitored under the internal controls has not been drawn up, even though the accord itself names cybersecurity, biosecurity and chemical threats as areas to watch while models are trained and used. The report also did not explain how the external auditors would be chosen. Communication with the companies will run through the Frontier Model Forum, an existing industry group, so the government does not need to open separate channels to each company.",
      "The task force itself is still young. Clayton announced its formation on Oct. 4, 2026, its first meeting was held on Oct. 15, and it is working within a 120-day window to report on the risks and opportunities of AI. In the same month, the White House also pushed the companies to disclose security incidents. The Dec. 3 meeting also touched on recently disclosed cryptography vulnerabilities, which officials said pose no immediate threat at present.",
      "For the industry, the deadlines are the first test of whether voluntary oversight can work without legislation. Supporters say a clear schedule gives investors, regulators and civil society a checklist for judging compliance. Critics note that without penalties, companies could meet the deadlines on paper — forming teams and hiring auditors — without changing how the most powerful models are built and used. The answer will only become visible on Dec. 31, when the companies must show their teams, auditors and road maps.",
      "Behind the deadlines is a task force structure led by Clayton with four vice chairs: FTC Chairman Andrew Ferguson, Pentagon technology chief Emil Michael and Office of Personnel Management Director Scott Kupor, along with one other vice chair. According to the law firm Crowell & Moring, the task force must report on the risks and opportunities of AI within 120 days of its formation. The structure shows the Trump administration chose a path of industry coordination — through the Frontier Model Forum — rather than creating a new regulator, a choice that speeds up the process but also limits the government's authority over the companies it oversees.",
      "The accord itself leaves the door open to a tougher step: its text says it may make sense to write the safeguard steps into law. For now, the Trump administration has chosen a voluntary approach, but that sentence signals that the Dec. 31 deadline could be a beginning, not an end, for oversight of the biggest AI labs. If the companies miss the deadlines without consequence, pressure to turn the voluntary accord into binding rules will almost certainly grow."
    ],
    "judul": "White House Sets AI Safety Audit Deadlines for the Six Biggest Labs"
  },
  "minimax-m4-model-ai-terbesar-tiongkok-chip-huawei": {
    "dek": "MiniMax has launched M4, a 2.74-trillion-parameter model built for Huawei's Ascend 950DT chip. Its shares surged as much as 42 percent intraday and closed 17.19 percent higher in Hong Kong on Dec. 4.",
    "isi": [
      "Shanghai became the center of attention in the AI industry this week after MiniMax launched M4, the largest AI model ever built in China, on Wednesday, Dec. 3, 2026. The model has 2.74 trillion total parameters, with 66 billion active parameters per token, and a one-million-token context window. What sets it apart is not only its size: M4 was designed from the start to run on Chinese-made chips, above all Huawei's Ascend 950DT, at a time when China's access to cutting-edge American AI accelerators is increasingly restricted.",
      "M4 is a natively multimodal mixture-of-experts model, the successor to M3, which MiniMax released on June 1, 2026. According to the company's technical report, M4 uses a sparse attention mechanism called MSA2 (MiniMax Sparse Attention 2) and an MFlashKV system to reduce dependence on high-bandwidth memory (HBM), the scarce and expensive component of AI chips. MiniMax claims the approach lets M4 reach 1,589 tokens per second per chip on the Ascend 950DT, at a speed of 100 tokens per second per user.",
      "The Shanghai company also claims M4 on Huawei's chip delivers three times the throughput of Moonshot's Kimi K3.1 running on Nvidia's GB300 at the same output speed, and exceeds every GB200 baseline in its comparison. Those figures are MiniMax's own claims and have not been independently verified by Bloomberg. The model can also run on the domestic Zhenwu M890 supernode from T-Head, Alibaba's chip unit.",
      "M4 is the first major upgrade from a Chinese lab since the United States tightened restrictions on access to advanced AI accelerators, and MiniMax's first flagship launch since the company listed on the Hong Kong Stock Exchange in January 2026, when it raised HK$4.8 billion, or about $614 million. Although it is described as an open-weight model, the model weights themselves have not been released; MiniMax's GitHub repository says the weights will be released after internal and third-party safety evaluations, which are expected to be completed within the next few weeks.",
      "The market responded enthusiastically. MiniMax shares, listed in Hong Kong, rose about 19 percent on Dec. 3 and closed at HK$132.60, then on Dec. 4 closed a further 17.19 percent higher at HK$155.40, after surging as much as 42 percent in intraday trading. According to exchange data cited by Unite.AI, the stock opened at HK$152.40 and traded in a range of HK$145.90 to HK$195.80, with turnover reaching HK$14.23 billion. The rise ran against the broader Hong Kong market, where the Hang Seng Index fell 1.17 percent the same day.",
      "MiniMax offers M4 through a developer API and the M Plan subscription, priced at $0.80 per million input tokens and $3.10 per million output tokens, plus $0.05 per million cached input tokens. In independent evaluation, M4 scored 63.74 percent on the Vals Finance Index, a finance benchmark from evaluator Vals AI. The company also disclosed a training detail: reinforcement learning used 20 percent of pre-training compute for M4, and the share is planned to rise to 50 percent in the next version.",
      "The business context matters too. MiniMax reported first-half 2026 revenue of $116.6 million, up 283.1 percent from the same period a year earlier. That growth shows the newly public company is not merely a research lab but a business already generating revenue — although its revenue figures remain far below those of the American AI giants.",
      "The M4 launch marks a new chapter in China's AI race: no longer a matter of chasing American models with American chips, but of building models designed for domestic chips. If its efficiency claims hold up in real use, the approach could reduce China's dependence on export-restricted hardware. But like all model performance claims, its true measure will only emerge once the weights are released and independent parties can test it themselves.",
      "The reception for M4 is the opposite of its predecessor's. When MiniMax released M3 in June 2026, the model struggled against offerings such as Moonshot's Kimi K3, and the company cut its price a week after launch. M4 is now said to lead two independent rankings for open-weight models, and Bloomberg says it shows high capability among its peers in areas from coding to agentic tasks — although Bloomberg also stresses it has not independently verified those performance claims. It is the contrast between M3 and M4 that drove the market's strong reaction: not just a new model, but evidence that a Chinese lab can leap far in a single generation.",
      "One thing MiniMax has not disclosed is which chips were used to train M4 — its technical report does not say. The company only says reinforcement learning and evaluation account for 30 to 40 percent of its total research-and-development compute. The omission matters because M4 is being presented as proof of China's chip independence, yet without training details, that claim still rests on the company's word. As with its other performance claims, the final answer awaits the release of the model weights and independent testing."
    ],
    "judul": "MiniMax M4, China's Largest AI Model, Runs on Huawei Chips"
  },
  "jensen-huang-akui-chip-nvidia-diselundupkan-ke-tiongkok": {
    "dek": "Under oath before the U.S. Senate, Nvidia chief executive Jensen Huang acknowledged that computers containing Nvidia chips have been smuggled into China — a reversal of his long-standing denials. Megaspeed, reported to have bought more than $4.6 billion in chips, is now under investigation by the Justice Department.",
    "isi": [
      "Nvidia chief executive Jensen Huang acknowledged under oath that computers containing Nvidia chips have been smuggled into China. The admission came during a hearing of the U.S. Senate Banking Committee on Thursday, Dec. 3, 2026, and reverses Huang's earlier statements denying any chip smuggling. 'Regretfully, I do believe that computers are being smuggled with our chips in it,' Huang told the senators — a sentence that immediately became headline news around the world.",
      "The hearing, titled 'Protecting America's AI Advantage: Oversight of U.S. Export Controls,' was chaired by Senator Tim Scott, a Republican, who opened by saying America's national security had been jeopardized. For more than three hours, senators from both parties pressed Huang about his relationship with a Chinese businesswoman, about Megaspeed — the Singapore-based cloud company suspected of diverting chips — and about whether he had misled the public and investors all along.",
      "Senator Elizabeth Warren, a Democrat and a senior member of the committee, reminded Huang that in May 2025 he had said there was 'no evidence of any chip diversion,' and in a Bloomberg interview in November 2025 he claimed to have 'chased down every single concern.' 'You seem to have lied about it to the public, to the federal government, and to your investors,' Warren said. She added that if Huang were found to have committed violations, 'you should be prosecuted to the full extent of the law.'",
      "Huang denied having lied, but acknowledged the smuggling happened beyond the company's direct control. In his account, Nvidia sells chips to computer makers, who then sell those computers to data centers and cloud providers, so chips can change hands many times before reaching their final destination. 'It's somewhere down the road, from our customers' customers' customer,' he said, adding that there are 'sources of leakages' along the supply chain. He stressed that Nvidia complies with all American export control laws and did not knowingly divert chips to China.",
      "The sharpest focus fell on Megaspeed, the Singapore cloud company reported to have bought more than $4.6 billion in Nvidia chips. Alice Huang, a former top Megaspeed executive reported to be linked to Chinese intelligence, was at the center of the hearing. Huang said Nvidia had investigated shipments to Megaspeed, but the company blocked some of those efforts, and Nvidia later put Megaspeed on a no-sale list in the summer of 2025. The U.S. Department of Justice is also investigating the case.",
      "The incriminating evidence became harder to dispute after a Dec. 1, 2026 report said three Chinese companies linked to Alice Huang possessed 400 servers, 28 of them equipped with Blackwell chips strictly banned from export to China. Another report said Nvidia chips that have been restricted for military use since 2023 were used to enhance the AI system of a Chinese satellite owned by Iran. In the hearing, Huang also acknowledged he had not told the board of directors about his relationship with Alice Huang, which he testified began in the second half of 2024 and ended between late 2025 and early 2026.",
      "Even under fire from both political camps, Huang held to his position that Nvidia's internal investigation found no evidence that Megaspeed diverted chips to China, and he said 'I should have been more careful' about his past statements. Nvidia later issued a statement defending Huang's testimony, saying he had made clear the company's compliance with export control law. According to the company, Huang and general counsel Tim Teter answered a combined 25 hours of congressional questions that week.",
      "The stock market barely reacted: Nvidia shares fell 0.8 percent on the day of the hearing. But the political impact could last longer. The Senate is considering an investigation into Nvidia's board of directors, and according to Le Monde, the commerce secretary is scheduled to testify on Dec. 17. The hearing also exposed a rare crack in Washington: Republican senators joined in condemning an executive backed by President Trump. For the chip industry, the message is clear — oversight of where advanced chips end up is now a matter of national security, not merely trade.",
      "Thursday's hearing was not Huang's first appearance on Capitol Hill that week. Two days earlier, on Tuesday, he sat through a marathon closed-door interview that frustrated lawmakers, and a day before the hearing, Nvidia general counsel Tim Teter gave separate testimony that the AP reported contradicted Huang's account. That sequence explains why the hearing was so tense: senators felt they had heard two different versions from the same company. The Senate is now considering an investigation into Nvidia's board of directors over Huang's relationship — a step that could extend the scandal far beyond a single hearing."
    ],
    "judul": "Under Oath, Jensen Huang Admits Nvidia Chips Were Smuggled Into China"
  },
  "google-rilis-gemini-4-live-dan-live-translate": {
    "dek": "Gemini 4 Live responds in 0.39 seconds, more than three times as fast as its predecessor. Live Translate renders more than 70 languages nearly twice as fast, and users in Indonesia can choose a local-accented voice named Pradipa.",
    "isi": [
      "Google on Wednesday, Dec. 2, 2026, released two voice-based artificial intelligence models, Gemini 4 Live and Gemini 4 Live Translate. Both are designed to make conversations with an AI assistant feel more natural: voice responses with almost no delay, and live translation of conversations in more than 70 languages. For users in Indonesia, there is news closer to home: Gemini now offers a voice with an Indonesian accent.",
      "Gemini 4 Live is the successor to Gemini 3.8 Live, Google's previous voice conversation model. According to Google, the new model produces its first audio in 0.39 seconds, more than three times as fast as its predecessor, which took more than one second. That speed matters because delay is the most disruptive thing in a voice conversation with AI: when the answer comes almost instantly, the exchange feels like talking to a person, not waiting for a machine to think.",
      "Speed is not the only improvement. In Tau Voice v2 testing, Gemini 4 Live scored 79.6 percent, up from 65.1 percent for Gemini 3.8 Live. The model also offers an adjustable reasoning level: simple requests are answered quickly, while more complicated tasks that require several steps are routed to deeper reasoning. For complex tasks that call on various tools, the model responds immediately by way of acknowledgment while it finishes the work in the background, so users are not left waiting in silence. Its video capability has also been improved: the model can speak proactively when the scene in front of the camera changes.",
      "Its twin, Gemini 4 Live Translate, handles live translation of conversations from one language to another. Google cut the initial translation wait nearly in half, from 3.20 seconds to 1.83 seconds, across more than 70 languages. On the S2S AutoMQM benchmark, which measures voice translation quality, the model scored 0.64 on a scale of 0 to 1, up from 0.54 for Gemini 3.5 Live Translate. The testing covered 1,500 speech segments spanning 12 language pairs from the FLORAS, ACL 60/60 and MCIF data sets. Google also says the translated voice sounds more natural, the character of the original speaker's voice is better preserved, and echo handling has been improved so the model does not translate its own voice.",
      "Most appealing to users in Indonesia is the local-accented voice option in the Gemini app. Users can choose a voice named Pradipa, designed with the rhythm, intonation and pronunciation character closer to how people speak in Indonesia. Other local accents available include the United States, Britain, India, South Korea and Brazil. Earlier, on Nov. 16, 2026, Google introduced 66 new regional voice options in the Gemini app for Android and iOS. For developers, Google provides more than 2,000 ready-to-use voices through Google AI Studio and the Gemini Live API, along with a custom voice replication option for advanced projects. Every audio stream from both models carries a SynthID watermark, an imperceptible marker that the audio was generated by AI.",
      "The rollout of the two models began on Dec. 2, 2026, with availability differing by service. Gemini 4 Live is already available in Gemini Live within the Gemini app and on the Antigravity developer platform, while Search Live will get it gradually around the world over the coming weeks. Gemini 4 Live Translate is available globally in the Google Translate app for Android and iOS, usable with any headphones, and in Google Meet for eligible Google AI subscribers. The two models are also the brains behind the smart glasses from Google and Samsung's collaboration, developed with Qualcomm, Gentle Monster and Warby Parker, which are already available to order and go on sale in stores on Dec. 10, 2026, though the translation feature on the glasses will initially be available only in the United States and Korea.",
      "The release continues the run of Gemini 4 updates Google began in October 2026 with the Gemini 4 Argon text model; now it is the audio models' turn to be updated. The move underscores that voice is becoming the next battleground for AI assistants: after text and images, technology companies are racing to build machines that can hear, understand and answer as fast as people speak. Google is embedding both models in many places at once, consumer apps, meeting services, developer APIs and even a device worn on the face, so the same technology can meet users in many different situations.",
      "It should be noted that all the figures in this announcement come from Google itself, and so far no independent testing of the two models has been published. Even so, the direction is clear: the voice assistant race is no longer about who answers most cleverly, but who speaks fastest and most naturally. For users in Indonesia, the impact is immediate: meetings with overseas partners can be translated in Google Meet, conversations while traveling can be translated in the ear through Google Translate, and Gemini can finally speak with an accent that sounds familiar."
    ],
    "judul": "Google Releases Gemini 4 Live and Live Translate, and Its AI Voice Now Speaks With an Indonesian Accent"
  },
  "new-asia-forum-bali-himpun-minat-investasi-us194-miliar": {
    "dek": "The inaugural New Asia Forum in Nusa Dua, Bali, closed with investor interest in a project pipeline worth $194 billion and more than 30 memorandums of understanding. Among the announcements, Antler committed $200 million to support more than 100 companies in Indonesia.",
    "isi": [
      "The inaugural New Asia Forum in Nusa Dua, Bali, closed with a big number: investor interest in an investment-opportunity pipeline worth $194 billion, or about 3,569.6 trillion rupiah, according to BeritaJejaring. The forum, held Dec. 3-4, 2026, also produced more than 30 memorandums of understanding signed over the two days. The event was held under the auspices of President Prabowo Subianto and brought together more than 2,500 delegates from more than 80 countries, representing about $70 trillion in assets under management.",
      "The energy and electricity sectors dominated investor interest. The organizers said investor demand rose in the final week of registration, so the Capital Commit program was expanded. Capital Commit is a closed session where investors and project owners discuss opportunities directly. Among the projects discussed was PLN's investment need for solar power plants with a peak capacity of 100 gigawatts. The $194 billion pipeline figure is the value of project opportunities that drew investor interest, not money that has already been disbursed or is certain to be spent, so its realization still depends on follow-through on each agreement.",
      "In his speech, President Prabowo announced that seaports, airports, toll roads and rail lines will be opened to private investment. He expressed his belief that the private sector will be the most efficient and cost-effective party in building infrastructure. Prabowo also invited investors to take part in Indonesia's economic transformation. The statement sent a clear policy signal to forum participants: the government wants private and foreign capital to move deeper into infrastructure projects that have long rested largely on the state and state-owned enterprises.",
      "Several of the announced agreements show where that capital is headed. Danantara Investment Management and Stonepeak signed an MoU to explore investment opportunities in Indonesia. Stonepeak is an international infrastructure investor with about $98 billion in assets under management; its target sectors include digital infrastructure, the energy transition, and transportation and logistics. Stonepeak's portfolio companies operating in Indonesia are expected to invest more than $5 billion in the country. For the technology sector, the presence of a digital infrastructure investor on the list is relevant because data centers, connectivity and the infrastructure supporting AI require large amounts of long-term capital.",
      "Danantara Investment Management also signed an MoU with 19 institutions to develop the Indonesia Commodities Exchange (IDCX), scheduled to take effect on Jan. 1, 2027. The institutions include international commodity traders, Indonesian banks and state-owned enterprises, commodity producers and logistics service providers. In addition, Danantara signed an MoU with the State Oil Fund of the Republic of Azerbaijan (SOFAZ) to explore joint investment opportunities in Indonesia and Azerbaijan. BPI Danantara also signed an MoU with Future of Egypt for Sustainable Development to increase cooperation in various areas of common interest.",
      "In the electricity sector, PT PLN (Persero) signed loan agreements with the state-owned banks BNI and BRI. PLN also agreed to power purchase agreements for the Sulbagsel wind power plants, with capacities of 70 MW and 60 MW, and the 100 MW Kedungombo floating solar power project with ACWA Power. Another agreement came from Denera, which signed a term sheet to acquire a 49 percent stake in PT Indo Green Power, the developer of a waste-to-energy project in Palembang. The series confirms that clean energy was the forum's most concrete theme.",
      "For the startup ecosystem, the announcement with the most direct impact came from Antler. Antler announced an investment commitment of $2 billion to support more than 1,000 companies in Asia, including $200 million for more than 100 companies in Indonesia. The commitment matters because early-stage funding is the main fuel for forming new technology companies. If it is carried out, more than a hundred Indonesian companies could receive capital and network support from the program, though the details of its schedule, priority sectors and investment scheme were not spelled out in the announcement that was read.",
      "The investment minister, who is also chief executive of Danantara Indonesia, Rosan Perkasa Roeslani, said the interest in the $194 billion pipeline reflected growing recognition of the region's investment potential. He said Danantara would invest alongside every partner that chooses to build in Indonesia and would report each agreement as it moves to the execution stage. In the forum's discussions, speakers also emphasized affordable energy as a condition for processing raw materials at home, legal certainty and quality of governance as the first things investors weigh, and the importance of local anchor capital to give global investors confidence.",
      "The real test of the New Asia Forum is not the size of the announced figures, but how many MoUs turn into projects that are actually built. The organizers said a second edition will be held in 2027 and that progress on the agreements signed in Bali will be reported there. The forum's format was even designed with a closing session reporting commitments against 30-, 60- and 90-day milestones. In other words, the public has a yardstick for judging whether the $194 billion pipeline becomes real investment, including Antler's $200 million for Indonesian companies, or stops at a forum announcement."
    ],
    "judul": "New Asia Forum in Bali Draws $194 Billion in Investment Interest; Antler Sets Aside $200 Million for Indonesian Startups"
  },
  "tsmc-tambah-investasi-us100-miliar-di-arizona": {
    "dek": "TSMC announced an additional $100 billion investment in its chip campus in Phoenix, Arizona, on top of the $265 billion commitment announced earlier. The announcement came at the groundbreaking for its fifth wafer fab, attended by the leaders of Apple, AMD, Broadcom and Qualcomm.",
    "isi": [
      "Taiwan Semiconductor Manufacturing Company (TSMC) is raising its bet on the United States again. On Friday, Dec. 4, 2026, the Taiwanese chip company announced an additional investment of $100 billion in its giant chip manufacturing campus in Arizona. The announcement was made at the groundbreaking ceremony for its fifth wafer fab in Phoenix. The addition comes on top of the $265 billion investment plan announced earlier, bringing TSMC's total planned investment in the United States to $365 billion, by the sum of the two figures.",
      "TSMC's chief executive, C.C. Wei, delivered the announcement before supporters and invited guests. According to TechCrunch, Wei joked that every time he met with supporters, he seemed to have to add $100 billion, then reaffirmed his commitment to building the most advanced manufacturing ecosystem in the United States. TSMC's chip buyers were also onstage, among them Tim Cook of Apple, Lisa Su of AMD, Hock Tan of Broadcom and Cristiano Amon of Qualcomm. TechCrunch noted, citing CNBC, that Nvidia's chief executive, Jensen Huang, was conspicuously not seen at the event.",
      "The scale of the figure shows how far the Phoenix project has grown from its original plan. TSMC chose Phoenix in 2020 as the site of its first advanced chip manufacturing in the United States. The initial investment then was $12 billion. According to the company, that plan later swelled to $265 billion before the latest addition was announced. In other words, a project that began as a single manufacturing site has become one of the largest industrial commitments in the history of semiconductor investment in the United States, at least by the value the company has announced.",
      "SiliconANGLE reported that the fifth fab is being built on a 2,000-acre campus near Phoenix and that the event was attended by President Donald Trump along with the technology company leaders. Citing Reuters, SiliconANGLE said the Phoenix site is planned to house 12 fabs and a research center. Citing CNBC, at least two of the fabs will be dedicated to chip packaging components, or advanced packaging. Those components matter because they allow several silicon dies to be combined into a single processor, a need that has become increasingly prominent in AI chips and high-performance computing.",
      "TSMC does produce several kinds of packaging technology. An interposer works like a chip-sized network that lets different silicon dies exchange data with one another. CoWoS technology allows several dies to be stacked on top of one another. TSMC also makes fan-out packaging, which uses extremely small wires to connect a processor's computing modules. According to SiliconANGLE, fan-out packaging costs less than an interposer, making it popular among phone makers. The presence of packaging capacity in Arizona means the advanced chip production chain in the United States does not stop at the wafer, but also covers the subsequent assembly stage.",
      "On process technology, a TSMC news release quoted by SiliconANGLE said the Phoenix campus will support the coming A14 node, though it is not yet clear how many fabs will use the technology. The complex will also make chips based on the earlier two-, three- and four-nanometer processes. The A14 node will use vertically stacked nanosheet transistor channels, so the channel width can be adjusted. TSMC cites Nanoflex Pro technology as one of the A14's distinguishing features, because it lets customers place transistors with different channel widths on the same chip to optimize processor designs in finer detail.",
      "The economic impact is also claimed to be large. Wei said the Phoenix campus is expected to create 40,000 construction jobs. Once all the fabs are operating, the site will employ 18,000 workers, and the project is expected to create 20,000 additional jobs indirectly in the local economy. Those figures are Wei's statements at the event, not the result of an independent audit. At the same event, Cook said the number of Apple chips produced at the Arizona fabs will exceed 100 million units by the end of the year, while Lisa Su disclosed that AMD has so far shipped millions of Arizona-made processors.",
      "Even so, an investment announcement is not the same as production capacity already in place. The sources read do not mention a production date, process node or wafer capacity specific to the fifth fab, whose construction has just begun, and TSMC itself has not detailed how many fabs will use A14. What is clear from the announcement is the direction: demand for advanced chips, especially for AI, is bringing TSMC's big customers together in Phoenix, and the company feels the need to add to its capital commitment once again. For the global industry, Arizona is no longer TSMC's pilot project in the United States, but a new center of gravity for advanced chip manufacturing outside Taiwan."
    ],
    "judul": "TSMC Adds $100 Billion Investment in Arizona, Bringing Total U.S. Plan to $365 Billion"
  },
  "musk-alihkan-tesla-ke-ai-dan-robotika": {
    "dek": "Tesla shareholders approved a $158.4 billion compensation package for Elon Musk, while talks on a Tesla-SpaceX merger that could create a $3.5 trillion giant continue. Tesla is also ending production of the Model S and Model X.",
    "isi": [
      "Elon Musk is steering Tesla into a new chapter: artificial intelligence and robotics. Tesla shareholders approved a compensation package worth $158.4 billion for Mr. Musk, a figure that underscores the scale of the company's bet on his leadership amid this strategic shift.",
      "At the same time, merger talks between Tesla and SpaceX continue. If realized, the combination of the two companies could create a giant worth $3.5 trillion, bringing the electric vehicle, energy and space businesses under one roof.",
      "As part of the shift in focus, Tesla is ending production of the Model S and Model X, the two oldest models in its vehicle lineup. The move marks the end of the era of Tesla's premium sedan and S.U.V. and makes clear that the company's future now rests on A.I. and robotics."
    ],
    "judul": "Musk Shifts Tesla Toward A.I. and Robotics Amid SpaceX Merger Talks"
  },
  "pendapatan-openai-mandek-saham-ai-tersungkur": {
    "dek": "The WSJ reported that OpenAI's revenue was running at an annualized pace of $50 billion in November, about 20 percent below its internal target. Nasdaq futures fell 1.9 percent.",
    "isi": [
      "The Wall Street Journal reported that OpenAI's revenue was running at an annualized pace of $50 billion in November, about 20 percent below the company's internal target. The news shook market confidence in the pace of growth of the artificial intelligence business.",
      "A.I. stocks tumbled in the wake of the report. Nasdaq futures fell 1.9 percent, reflecting investor concern that the valuations of A.I. companies have run ahead of the revenue they actually generate.",
      "The pressure comes amid growing questions about when the enormous investments in A.I. will begin to produce commensurate returns. For now, the market is choosing caution."
    ],
    "judul": "OpenAI Revenue Stalls Below Target, and A.I. Stocks Tumble"
  },
  "raksasa-teknologi-serukan-migrasi-enkripsi-pascakuantum": {
    "dek": "Anthropic, OpenAI, Cloudflare, Amazon, Microsoft, Apple, Alphabet and Oracle backed faster adoption of post-quantum cryptography standards. Palo Alto rose 8 percent and CrowdStrike 7 percent, while Bitcoin plunged to about $53,000.",
    "isi": [
      "Eight technology giants — Anthropic, OpenAI, Cloudflare, Amazon, Microsoft, Apple, Alphabet and Oracle — backed faster adoption of post-quantum cryptography standards. The joint call comes amid concern that quantum computers will one day be able to break the encryption that has long protected data on the internet.",
      "The market responded positively. Shares of Palo Alto rose 8 percent and CrowdStrike rose 7 percent, as investors snapped up cybersecurity companies seen as the biggest beneficiaries of a sweeping migration to the new encryption.",
      "Bitcoin, by contrast, plunged to about $53,000. The cryptocurrency came under pressure amid the turmoil in technology markets, moving in the opposite direction from cybersecurity stocks, which surged."
    ],
    "judul": "Tech Giants Call for a Shift to Post-Quantum Encryption, and Cybersecurity Stocks Soar"
  },
  "bandung-startup-pitching-day-2026": {
    "dek": "APROS, Nera Fintech, Proteka, and TB VECTOR won awards at the event, which brought together 21 startups with dozens of investors, including MDI Ventures and Mandiri Capital.",
    "isi": [
      "A total of 21 startups showcased their innovations at Bandung Startup Pitching Day 2026, an event that brought startup founders together with dozens of investors. Among the investors in attendance were MDI Ventures and Mandiri Capital.",
      "Four startups won awards at the event: APROS, Nera Fintech, Proteka, and TB VECTOR. The awards were a recognition of the innovations they presented to investors.",
      "Events like this serve as an important bridge for regional startup ecosystems. For Bandung startups, meeting investors in person is a first step toward securing funding and expanding their networks."
    ],
    "judul": "21 Bandung Startups Meet Investors at Bandung Startup Pitching Day 2026"
  },
  "ekonomi-digital-indonesia-tetap-tumbuh": {
    "dek": "NTT Data is increasing its data center investment in Jakarta; Indonesia's data center market is forecast to rise from $2.81 billion (2025) to $6.08 billion (2031). Meanwhile, Flip has cut about 15 percent of its employees.",
    "isi": [
      "Indonesia's digital economy continues to show signs of growth. NTT Data is increasing its data center investment in Jakarta, and Indonesia's data center market is forecast to rise from $2.81 billion in 2025 to $6.08 billion in 2031.",
      "On the funding side, Astro is reportedly seeking new funding. The news suggests that quick-service startups in Indonesia still attract investor interest, even though the global funding climate is no longer as easy as it was a few years ago.",
      "But not all the news is good. Flip has cut about 15 percent of its employees, a reminder that behind the growth of the digital economy, technology companies still have to safeguard their efficiency and the sustainability of their businesses."
    ],
    "judul": "Indonesia's Digital Economy Keeps Growing: Astro Seeks Funding, Jakarta Data Centers Expand"
  },
  "warren-buffett-meninggal-dunia-96-tahun": {
    "dek": "The king of investing and the most influential figure in the capital markets has died, closing an era of six decades at the helm of Berkshire Hathaway.",
    "isi": [
      "Warren Buffett, the king of investing and the most influential figure in the capital markets, has died at the age of 96. His passing closes one of the longest and most influential eras in the history of modern finance.",
      "For six decades, Buffett led Berkshire Hathaway and built a reputation as the most respected investor in the world. His investment philosophy - buying good companies at a fair price and holding them for the long term - became a guiding principle for millions of investors around the world.",
      "Buffett's legacy is not only wealth and companies, but also a way of thinking about patience, discipline, and integrity in investing. The capital markets have lost a figure who will be hard to replace."
    ],
    "judul": "Warren Buffett Dies at 96"
  },
  "apple-tuduh-openai-curi-rahasia-dagang": {
    "dek": "The feud between the two AI giants is heating up in the legal arena.",
    "isi": [
      "Apple has accused OpenAI of stealing 481 trade secrets. The allegation is intensifying the feud between two technology giants that have long competed in artificial intelligence.",
      "The dispute, which has now entered the legal arena, shows how fierce the race for advantage in the AI industry has become. Trade secrets — from technology to internal ways of working — have become the front line of competition among the world's largest companies.",
      "If it continues, the dispute could reshape the map of global AI competition, including how technology companies protect their knowledge from rivals."
    ],
    "judul": "Apple Accuses OpenAI of Stealing 481 Trade Secrets"
  },
  "data-21-juta-pengguna-character-ai-dilelang": {
    "dek": "The AI platform went bankrupt and its user data was put up for auction, a reminder about data governance at AI startups.",
    "isi": [
      "The Character.AI platform has gone bankrupt, and the data of its 21 million users was auctioned for Rp165 billion. The fate of the once hugely popular AI platform ended at the auction table, along with the data of its millions of users.",
      "The auction of user data raises serious questions about data governance at AI startups. When a company collapses, user data becomes an asset to be bought and sold — and users rarely have control over what happens next.",
      "The Character.AI case is a warning to the industry: rapid user growth does not guarantee a sustainable business, and data protection must be considered from day one, not after it is too late."
    ],
    "judul": "Data of 21 Million Character.AI Users Auctioned for Rp165 Billion"
  },
  "data-57-juta-akun-fore-coffee-bocor": {
    "dek": "PT Fore Kopi Indonesia Tbk has disclosed a cybersecurity incident affecting about 5.7 million customer accounts on its app.",
    "isi": [
      "PT Fore Kopi Indonesia Tbk has disclosed a cybersecurity incident affecting about 5.7 million customer accounts on its app. The scale of the leak places it among the largest data incidents to hit an Indonesian consumer company this year.",
      "The publicly listed coffee company now faces questions about how customer data was protected and what recovery steps it is taking after the incident came to light.",
      "The case is a reminder that retail and consumer service companies — not only technology firms — are now targets of cyberattacks, with the data of millions of customers at stake."
    ],
    "judul": "Data From 5.7 Million Fore Coffee Accounts Leaked"
  },
  "genari-startup-mahasiswa-undip-raih-penghargaan": {
    "dek": "Turning waste into solid bioethanol fuel; 461 packages sold in three months across five provinces.",
    "isi": [
      "GENARI, a startup founded by students at Diponegoro University, has won the National Best MSME Award. The startup turns waste into solid bioethanol fuel, transforming a garbage problem into an energy product.",
      "GENARI's product sold 461 packages in three months, reaching five provinces. The figure shows that a waste-based product is not merely an idea, but a business that has already found its buyers.",
      "The national award is proof that student innovation can break into a real market. GENARI shows the way for other campus startups: start with a problem close at hand, build the product, and prove it with sales."
    ],
    "judul": "GENARI, a Diponegoro University Student Startup, Wins National Best MSME Award"
  },
  "kemnaker-itb-dukung-startup-digital": {
    "dek": "The YDEEP 2026-2027 program with UNDP: funding, incubation and networks for digital startups.",
    "isi": [
      "The Ministry of Manpower, together with the Bandung Institute of Technology, is supporting digital startups through the YDEEP 2026-2027 program, run jointly with UNDP. The program provides funding, incubation and networks for digital startups.",
      "Three businesses received funding under the program. The support is expected to help young founders grow their businesses from the early stage toward a broader market.",
      "Collaboration among the government, universities and international institutions like this is one important path for the birth of new digital startups in Indonesia, especially outside the established technology hubs."
    ],
    "judul": "Manpower Ministry and ITB Back Digital Startups as Three Businesses Receive Funding"
  },
  "waymo-negosiasikan-penjualan-saham-karyawan": {
    "dek": "Up 11 percent from $126 billion in February.",
    "isi": [
      "Waymo is negotiating an employee share sale at a valuation of $140 billion. The figure is up 11 percent from a valuation of $126 billion last February.",
      "The increase in valuation reflects market confidence in Waymo's autonomous vehicle business. Amid intensifying competition in driverless cars, Waymo has managed to maintain its position as one of the most valuable players in the sector.",
      "An employee share sale of this kind is also a way for a company to provide liquidity to its employees, without having to wait for an initial public offering."
    ],
    "judul": "Waymo in Talks on Employee Share Sale at $140 Billion Valuation"
  }
};

export type EditorPickTranslation = {
  judul: string;
  ringkasan: string;
  kenapaPenting: string;
};

export const editorPickTranslationsEn: Record<string, EditorPickTranslation> = {
  "gedung-putih-tetapkan-tenggat-audit-keamanan-ai-enam-lab": {
    "judul": "White House Sets AI Audit Deadlines",
    "ringkasan": "The White House AI task force has set deadlines for the six biggest labs — SpaceX, Google, Meta, Nvidia, OpenAI and Anthropic — to form internal safety teams and hire external auditors by Dec. 31, 2026, followed by board compliance committees on Jan. 31, 2027.",
    "kenapaPenting": "These are the first concrete deadlines under the voluntary AI safety accord — and because the accord is not binding, the public now has dates to judge whether the companies keep their promises."
  },
  "minimax-m4-model-ai-terbesar-tiongkok-chip-huawei": {
    "judul": "MiniMax M4 Runs on Huawei Chips",
    "ringkasan": "MiniMax has launched M4, a 2.74-trillion-parameter model built for Huawei's Ascend 950DT chip. Its shares surged as much as 42 percent intraday and closed 17.19 percent higher in Hong Kong on Dec. 4.",
    "kenapaPenting": "M4 shows China is now building AI models designed for domestic chips — a direct answer to American chip export restrictions."
  },
  "jensen-huang-akui-chip-nvidia-diselundupkan-ke-tiongkok": {
    "judul": "Huang Admits Nvidia Chips Were Smuggled",
    "ringkasan": "Under oath before the U.S. Senate, Nvidia chief executive Jensen Huang acknowledged that computers containing Nvidia chips have been smuggled into China — a reversal of his long-standing denials. Megaspeed, reported to have bought more than $4.6 billion in chips, is now under investigation by the Justice Department.",
    "kenapaPenting": "The hearing turned chip export oversight from a trade matter into a national security matter, with senators from both parties condemning Huang in a hearing lasting more than three hours."
  },
  "raksasa-teknologi-serukan-migrasi-enkripsi-pascakuantum": {
    "judul": "The Call to Shift to Post-Quantum Encryption",
    "ringkasan": "Eight technology giants backed faster adoption of post-quantum cryptography standards. Shares of Palo Alto rose 8 percent and CrowdStrike 7 percent, while Bitcoin plunged to about $53,000.",
    "kenapaPenting": "The joint call marks a turning point: encryption migration is now an industry agenda, and the market has already picked its winners in cybersecurity stocks."
  },
  "apple-tuduh-openai-curi-rahasia-dagang": {
    "judul": "Apple Accuses OpenAI of Stealing 481 Trade Secrets",
    "ringkasan": "Apple has accused OpenAI of stealing 481 trade secrets, intensifying the feud between two AI giants that has now entered the legal arena.",
    "kenapaPenting": "The dispute shows the race for AI advantage is shifting from products to the courts — and how companies protect their knowledge could reshape the competitive map."
  },
  "google-rilis-gemini-4-live-dan-live-translate": {
    "judul": "Gemini Now Speaks With an Indonesian Accent",
    "ringkasan": "Google has launched Gemini 4 Live and Live Translate: voice responses in 0.39 seconds, live translation across more than 70 languages nearly twice as fast, and an Indonesian-accented voice option named Pradipa.",
    "kenapaPenting": "Voice is becoming the next battleground for AI assistants — and for the first time, Indonesian users get a local accent, not merely Indonesian spoken with a foreign one."
  },
  "tsmc-tambah-investasi-us100-miliar-di-arizona": {
    "judul": "TSMC Adds $100 Billion in Arizona",
    "ringkasan": "TSMC announced an additional $100 billion investment for its Phoenix chip campus at the groundbreaking of its fifth wafer fab, on top of a previous $265 billion commitment. Leaders of Apple, AMD, Broadcom and Qualcomm attended, with the site planned to hold 12 fabs and a research center. The campus will also support the A14 node as well as two-, three- and four-nanometer processes.",
    "kenapaPenting": "The addition shows demand for AI and advanced chips is still driving the largest manufacturing expansion outside Taiwan. For the global supply chain, Arizona is increasingly a strategic production hub, not merely a backup location."
  },
  "new-asia-forum-bali-himpun-minat-investasi-us194-miliar": {
    "judul": "Bali Forum Draws a $194 Billion Pipeline",
    "ringkasan": "The inaugural New Asia Forum in Nusa Dua closed with investor interest in a $194 billion project pipeline and more than 30 memorandums of understanding, dominated by energy and electricity. President Prabowo opened ports, airports, toll roads and railways to private investment. Antler also committed $200 million for more than 100 companies in Indonesia.",
    "kenapaPenting": "The forum tests whether Danantara can turn global investor interest into real projects, including digital infrastructure and startup funding. Pipeline figures and MoUs only matter if their follow-through is reported and realized."
  },
  "musk-alihkan-tesla-ke-ai-dan-robotika": {
    "judul": "Tesla–SpaceX Merger",
    "ringkasan": "Tesla shareholders approved a $158.4 billion compensation package for Elon Musk, while talks on a Tesla–SpaceX merger that could create a $3.5 trillion giant continue. Tesla is also ending production of the Model S and Model X.",
    "kenapaPenting": "If realized, it would be one of the largest mergers in technology history — and mark Tesla's official shift from a car company to an AI and robotics company."
  },
  "pendapatan-openai-mandek-saham-ai-tersungkur": {
    "judul": "OpenAI Revenue Stalls",
    "ringkasan": "The WSJ reported OpenAI's revenue was running at a $50 billion annual pace in November, about 20 percent below its internal target. AI stocks tumbled and Nasdaq futures fell 1.9 percent.",
    "kenapaPenting": "The market is starting to test whether AI company valuations match their actual revenue — and so far, the answer is not convincing."
  }
};
