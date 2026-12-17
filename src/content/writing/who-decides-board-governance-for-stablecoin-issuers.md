---
title: "Who Decides? Board Governance for Stablecoin Issuers"
date: 2026-12-16
# DRAFT (written by Claude, not Or): the description and the kicker below. Edit or replace them.
description: "The GENIUS Act regulates what backs a stablecoin but not who inside the issuer decides what to hold, what to sell in a run, and whose coins to freeze. This paper proposes a board risk committee, annual board certification, a board-approved freeze policy, and ownership disclosure."
tags: [Law, Crypto]
draft: false
featured: true
kicker: "Written for Global Capital Markets and Governance, December 2026"
pdf: "/Or-Menashe-Who-Decides.pdf"
---

## Introduction

On September 30, 2026, Tether held $122.8 billion of United States Treasury bills.[^1] That same month, the Treasury put Saudi Arabia’s total holdings of a Treasury securities at $135.9 billion and Bermuda’s at $108.5 billion.[^2] Tether, a company registered in El Salvador whose current owners do not appear in its Salvadoran filings, therefore ranks between a G20 sovereign and a British Overseas Territory among the holders who fund the United States government.[^3]

On the day President Trump signed the GENIUS Act, the Treasury Secretary said stablecoin growth would increase demand for Treasuries.[^4] A sitting Federal Reserve Governor went further and argued that the new demand would put downward pressure on interest rates.[^5] The United States, in effect, declined to build a digital dollar and asked private companies to build one (or many) for it.

The GENIUS Act, by and large, is focused on what may back a stablecoin – cash, short-term Treasuries, and a few other safe assets.[^6] On governance, however, it says very little, since it does not say who inside the issuer chooses among those assets or how much of each to hold (the reserve decision), who decides what to sell when holders want their money back (the liquidity decision), or who decides whose coins to freeze (the freeze decision). The reserve decision and the liquidity decision directly affect the market for short-term government debt, while the freeze decision, when no court order or sanctions designation stands behind it, is an illicit-finance tool that the government has in practice left to the private sector to use under high stakes and time pressure.[^7] GENIUS and the OCC’s implementing rule, the first final rule under the Act, leave all three decisions to the issuer and ask only that its CEO and CFO certify the monthly reserve report.[^8] Neither requires the board to make the reserve decision, the liquidity decision, or the freeze decision.[^9]

In this paper I argue that the United States has delegated (not in the constitutional sense) a quasi-sovereign function, issuing money, that creates demand for its debt, and making illicit-finance judgments akin to government sanctions, to issuers whose governance was built for payment companies, and that the GENIUS framework regulates the assets of that function without regulating who makes the critical decisions. As we will see, the problem grows when the issuer sits outside the United States. The cost of a bad decision falls on others: the coin holders, retail or institutional, bear the loss when a reserve decision goes wrong, while the Treasury market and national security bear the cost of a bad liquidity decision or a bad freeze decision.

The obvious questions is, “Why isn’t ordinary corporate law enough?” Directors already owe the company duties of care and loyalty, and under *Caremark* and *Marchand* a board must oversee the risks that are mission critical to the business.[^10] Those duties, however, fall short here for four reasons, which Part III.E develops in detail. First, they run to the corporation and are enforced by stockholders, whose appetite for reserve yield is the pressure a board should resist, while coin holders are creditors who may sue only once the issuer is insolvent, which usually means after the run. Second, they work through litigation years after the loss, while a run takes a weekend. Third, oversight law asks whether a board had a reporting system, not what the system decided, and the choices that move the Treasury market, such as which banks, how much weekend cash, and how much in the fund, are business judgments that Delaware courts will not second-guess. Fourth, the doctrine is Delaware’s, and Tether is a Salvadoran company.[^11] The gap, then, does not come from any claim that issuers stand in for the Treasury and so owe a higher standard; it comes from the fact that the government handed these issuers public decisions while private law makes them answer only to stockholders.

I propose a narrow fix, built almost entirely from tools that are already used to mitigate risk in banks and money market funds. For issuers above $10 billion, a board risk committee would make the reserve decision and the liquidity decision, modeled on the risk committee the Federal Reserve requires of large bank holding companies and on the money market fund board under Rule 2a-7, with a chief risk officer above $50 billion whom only the committee can remove, as the OCC already provides at large national banks. The board would give the anti-money-laundering (“AML”) certification itself every year, following New York’s annual board resolution but without New York’s option to let a senior officer sign instead, and it would approve a written freeze policy, much as bank board’s already approve their AML programs. Every issuer, of any size, would publicly disclose who owns it, making public what the OCC already collects. The one new element is a duty, owed by committee members to holders and enforced by the regulator, to put redemption at par ahead of reserve yield, adapted from the money market fund board and from the Act’s own priority for holders in insolvency. While regulators can impose the board approvals now, the committee’s structure, the duty to holders, and the core of the freeze policy need Congress.[^12]

## I. Why the Government Relies on Stablecoin Issuers

### A. One Order, Two Decisions

The policy behind GENIUS began with a single executive order, Executive Order 14,178, signed January 23, 2025, which refused a government digital dollar and, in the same text, promoted private ones.[^13] In doing so, the order explicitly and implicitly makes two decisions.

The first decision was to refuse a central bank digital currency (“CBDC”), and the order directs executive agencies, except as required by law, not to establish, issue, or promote a CBDC,[^14] and it cites threats to financial stability, individual privacy, and national sovereignty.[^15] The order, however, never names the Federal Reserve,[^16] and whether a presidential directive can bind an independent central bank is at least open to doubt; a later President could also revoke it. Congress closed those gaps, at least for a time, when a provision of the 21st Century ROAD to Housing Act barred the Federal Reserve from issuing a CBDC, directly or through an intermediary, through December 31, 2030.[^17]

The second decision was to promote private dollar stablecoins, and the same order made “the sovereignty of the United States dollar,” advanced in part through “lawful and legitimate dollar-backed stablecoins worldwide,” an express policy of the executive branch,[^18] and six months later Congress enacted the GENIUS Act, the first federal licensing regime for payment stablecoin issuers.[^19] The order framed that embrace as a matter of the dollar’s standing in the world.[^20] Officials, however, soon added that demand for the government’s debt is a driver of the order. On the day the Act became law, Secretary Bessent said that stablecoin growth would increase demand for the Treasuries that back them,[^21] and by November 2025 he was telling the Treasury Market Conference that the market, then about $300 billion, could grow tenfold by the end of the decade, and that as stablecoins grow, so will demand for Treasury bills.[^22] Governor Miran, in a speech that gave his own views and not the Board’s, went further and cited an estimate that stablecoin demand could put as much as forty basis points of downward pressure on interest rates.[^23]

Read together, the two decisions look like a trade between public and private markets, because in a single order the government refused to issue a digital dollar and promoted private ones instead, and its officials then praised those private dollars for buying its debt. A reader could fairly infer that the first decision was made for the sake of the second, but I do not go that far. The order gives privacy and financial stability as its reasons for refusing a CBDC,[^24] and I have found no official document that ties the refusal to Treasury demand. My claim is that with a government digital dollar ruled out, private stablecoins are the digital dollar, and officials welcomed them partly because their reserves buy Treasury bills. A public goal, steady demand for the government’s debt, therefore, rides on choices that private companies make, and no public body makes or approves those choices in advance.

### B. Why Treasury Demand Is a Public Function

Stablecoin issuers perform a public function, because the government is counting on them to make its borrowing cheaper and their own reserve decisions determine whether that happens. The price of the government’s debt matters because it is a national security variable. Under what Niall Ferguson calls Ferguson’s Law, a great power that spends more on debt service than on defense risks ceasing to be one,[^25] and in the 2024 fiscal year the United States was on the wrong side of that line: net interest on the public debt, $949 billion, exceeded the Defense Department’s military spending of $826 billion.[^26] When a government in that position adopts a policy whose stated benefit is cheaper borrowing, the entities that deliver the benefit perform a public function, and officials have said plainly that stablecoins will deliver it by creating new demand for Treasury bills.[^27] How much new demand they create, however, depends on two things. The first is where the money behind a stablecoin comes from. A dollar that moves from a bank account into a stablecoin creates new demand, because the bank was not holding bills with that dollar and the issuer now buys them. A dollar that moves from a money market fund creates almost none, because the fund already held bills and simply sells them to the issuer. According to the economists Nellie Liang and Brent Neiman, a dollar that comes from a bank deposit adds about seventy-one cents of new bill demand, and a dollar that comes from a money market fund adds almost nothing.[^28] The Treasury Borrowing Advisory Committee, which advises the Treasury on its debt, projected about $900 billion of new bill demand if the market reaches $2 trillion by 2028, but warned that the money would likely come out of bank deposits.[^29] The second thing is what the issuer decides to buy. The Act does not require an issuer to hold any Treasury bills, so an issuer could keep its entire reserve in bank deposits and create no new demand at all.[^30] The benefit the government is counting on therefore depends on a private company’s reserve decision. Nellie Liang and William Dudley go further and conclude that the net saving is probably negligible, because cheaper bills are offset by the profit the government loses as people hold less paper currency; the argument here, however, rests on the government’s reliance on the benefit, not on its size.[^31]

If money market funds and foreign central banks buy bills too, why does no one treats them as performing a public function. What separates stablecoin issuers is that the government has tied itself to them in ways it has not tied itself to any other buyer. The law steers their reserves toward federal debt, since apart from bank deposits nearly everything the Act allows is a short-term claim on the government;[^32] the Treasury Secretary has said publicly that he is counting on their purchases;[^33] the Act requires them to be able to freeze coins, which gives them a role in sanctions enforcement;[^34] and because two firms, Tether and Circle, hold most of the market, the decisions of two companies drive that demand.[^35] When a money market fund changes its holdings, it makes an investment choice, but when a stablecoin issuer changes its reserve, it decides how much of a stated public policy will actually be delivered. That is why the reserve decision is a public function, and yet the law does not say who inside the issuer makes that decision or whom that person answers to.

### C. A Benefit Without a Say

When the government has recently treated a private company as a national security asset, it has taken something in return, usually a say in how the company is run, but with stablecoin issuers it takes the benefit and asks for nothing. In June 2025, when the government cleared Nippon Steel’s acquisition of U.S. Steel, it took a golden share, a special share that gives the government governance rights over the company that ordinary shareholders do not have.[^36] In Intel, it took a 9.9 percent equity stake, and although it agreed to be a passive owner with no board seat, it still left the deal holding a piece of the company.[^37]

Stablecoin issuers reverse that pattern, because the government relies on their balance sheets as a steady source of demand for its short-term debt, the benefit described in Part I.B, yet it holds no stake in any issuer and has no voice in the reserve decision or the liquidity decision. Apart from barring people convicted of certain felonies and reviewing license applications, the law does not even address who sits on an issuer’s board.[^38] I call this a golden share in reverse, because the public collects the benefit, much as a shareholder collects a dividend, while the issuer keeps every vote.

## II. Stablecoins and the Treasury Market

### A. How Many Treasuries the Issuers Hold

Two companies hold most of the stablecoin market and, through it, a measurable share of the market for the government’s short-term debt. Tether’s USDT accounts for about 61 percent of the roughly $289 billions of stablecoins outstanding,[^39] and Circle’s USDC for about 24 percent.[^40] At the end of September 2026, Tether held $122.8 billion of Treasury bills directly,[^41] and at the end of October most of Circle’s $70.5 billion reserve sat in a BlackRock government money market fund holding $25.4 billion of Treasuries.[^42] Together the two issuers hold about $150 billion of Treasuries, roughly 2 percent of all bills outstanding,[^43] and Tether’s bills alone equal about 43 percent of the bills held by all foreign official institutions, such as central banks, combined.[^44]

### B. Issuers Choose Their Own Reserves

The GENIUS Act lets each issuer choose its own reserves, and that choice decides whether the government gets the Treasury demand it is counting on and whether the coin stays worth a dollar. Contrary to a common misreading, however, the Act does not require Treasuries; section 4(a)(1)(A) requires a dollar of reserves for every coin, drawn from a list that includes cash, Federal Reserve balances, deposits at insured banks, Treasuries maturing in ninety-three days or less, overnight repurchase agreements, and government money market funds.[^45] The Act sets no minimum for any category, and the OCC’s final rule adds only a 5 percent floor in demand deposits or Federal Reserve balances and a cap of 40 percent with any single counterparty.[^46] An issuer could therefore hold nothing but bank deposits and still comply, and if it did, it would buy no Treasuries, so the demand the government is counting on would never arrive, and its reserve would be only as safe as its banks, because deposit insurance stops at $250,000.[^47]

Circle shows what that second risk looks like in practice, because when Silicon Valley Bank failed on Friday, March 10, 2023, $3.3 billion of USDC reserves, about 8 percent, was stuck there.[^48] Redemptions stopped over the weekend, and USDC fell as low as eighty-six cents,[^49] and it recovered only after Sunday, when the Treasury, the Federal Reserve, and the FDIC invoked the systemic risk exception, which lets the FDIC protect uninsured depositors when a bank’s failure threatens the financial system, and promised to pay every SVB depositor in full;[^50] the FDIC later charged the cost to banks through a special assessment.[^51] Nothing Circle held was forbidden, since bank deposits are on the GENIUS list.[^52] What failed was Circle’s own decision to keep that much money at one bank, and what saved the coin was a rescue built for bank depositors, which the government had no duty to extend and may not extend to a stablecoin next time. Tether, which is not yet subject to the Act, shows what an issuer picks when the choice is entirely its own.[^53]

In both cases, someone inside the issuer made the reserve decision, and that matters because the people who make the reserve decision work for the company, which keeps whatever the reserve earns. Their pull, therefore, is toward the company’s profit, not toward keeping the coin safe or buying the Treasuries the government wants, and the Act does not require anyone inside the issuer to put those public goals first.[^54]

### C. What Happens in a Run

The second decision that affects the public is what to sell, and how fast, when holders want their money back, and the issuer makes that decision alone. A run on a large issuer would reach the public in three ways: it would pull cash out of the market that finances Treasury trading, push down bill prices when that market is already strained, and could leave holders unpaid over a weekend.

Repo made up about 55 percent of the Circle Reserve Fund at the end of October 2026,[^55] and because repo is a one-day loan of cash backed by Treasuries, the fund meets redemptions simply by not lending the cash out again. A large redemption is therefore first a withdrawal of cash from the repo market. According to the Federal Reserve Bank of New York, 77 percent of the fund’s repo by late 2025 ran through sponsored clearing, a channel in which banks bring borrowers with a net demand for funding, such as hedge funds, into the central clearinghouse.[^56] If other lenders replace the cash, those borrowers may not notice; if they do not, the borrowers must find funding elsewhere or sell Treasuries. The OCC’s rule makes this exposure easier to build, because its 40 percent cap on any single counterparty does not apply to centrally cleared repo.[^57]

Bills are sold only after the repo has run off, and the price effect then depends on the state of the market. Rashad Ahmed and Iñaki Aldasoro of the Bank for International Settlements found that $3.5 billion of new stablecoin money lowers three-month bill yields by up to 0.04 percentage points within ten days, and by roughly twice that when the dealers who make the bill market are under stress.[^58] The same flow therefore moves prices most when the market is strained, which is when a run would come, and higher bill yields mean the government pays more to borrow.

The third risk is a timing mismatch. Holders can redeem a stablecoin at any hour, but the issuer can turn its reserves into cash only on business days, so a run that starts on a weekend must be paid from whatever cash the issuer already holds at its banks. Bills can be sold, and repo comes back as cash, only when markets and payment systems are open, and overnight repo made on a Friday does not return until Monday.[^59] Tether’s September report shows about $20 million of cash and bank deposits behind $183.5 billion of coins, about one cent for every $100,[^60] and even the OCC’s 5 percent cash floor, about $3.5 billion at USDC’s October size, pays out only as fast as the issuer’s banks can move money on a weekend.[^61]

No real run has yet tested these channels, so the size of each effect is an estimate, but who sets the exposure is not: how much of the reserve sits in repo, and how much cash is held back for a weekend, are choices the issuer makes alone, and the people making them work for a company that earns more the less idle cash it keeps.

## III. What the Law Requires of Issuer Boards

### A. The GENIUS Act

The GENIUS Act is not a pure disclosure statute. On the asset side it is prudential, in that it dictates what reserves may be, bars rehypothecation with narrow exceptions, and requires that reserves be identifiable.[^62] It requires a public redemption policy and a monthly reserve report,[^63] examined monthly by a registered accounting firm and certified by the CEO and CFO under the criminal penalties Congress wrote for Sarbanes-Oxley certifications.[^64] It also treats issuers as financial institutions under the Bank Secrecy Act and requires them to be able to seize, freeze, burn, or block coins on lawful order.[^65]

On governance, however, the statute’s content comes down to four provisions. Section 4(f) bars anyone convicted of certain felonies from being an officer or director.[^66] Section 5(c) has regulators weigh the competence, experience, and integrity of officers, directors, and principal shareholders when they review an application.[^67] Section 4(a)(5) requires a designated anti-money-laundering officer.[^68] Finally, section 5(i) requires each issuer to certify, within 180 days of approval and every year after, that its anti-money-laundering and sanctions programs are reasonably designed, with knowingly false certifications punishable under 18 U.S.C. § 1001.[^69] However, the statute does not say who signs that certification, and there is no requirement of independent directors, an audit or risk committee, a chief risk officer, or a clawback. The statute nowhere assigns a duty to an issuer’s board of directors.[^70]

A banking lawyer will object that the statute is not the whole story, and the objection has some force. An issuer that holds a national trust bank charter is a national bank, and the OCC’s Bank Secrecy Act rule requires the bank’s board of directors to approve its compliance program.[^71] That rule, however, reaches only compliance programs, and only issuers that are national banks; it says nothing about the reserve decision, a weekend run, or a freeze, and it leaves out nonbank, state-qualified, and foreign issuers. FinCEN’s pending rule for all issuers asks for less, since under it the board, a comparable governing body, or senior management could approve the program.[^72] Accountability thus attaches to management through certification and to directors only at the door, through a felony bar and a licensing review. After licensing, a regulator may remove a director who breaks the law,[^73] but that power punishes violations after they happen.

The statute also limits how far regulators can go. Capital, reserve diversification, and interest rate standards under section 4(a)(4) must fit each issuer’s business model and risk profile and may not exceed what ongoing operations require, and operational and compliance standards must set principles rather than detailed rules.[^74] Section 5(g) adds that regulators “may not impose requirements in addition to the requirements specified under section 4.”[^75] Yet section 4 itself directs regulators to write diversification standards, expressly including deposit concentration at banks, and risk management standards, expressly including Bank Secrecy Act and sanctions compliance.[^76] A rule that the board, or a committee it chooses, approve the reserve, liquidity, and compliance policies says who must approve a policy that section 4 already requires; it adds no new policy. That is my reading, and under *Loper Bright* a court will read section 5(g) for itself, giving the agency’s view only the weight its reasoning earns.[^77] The board certification rests on section 5(i), not on section 4, and FinCEN’s program rule rests on the Bank Secrecy Act. By contrast, the independence and makeup of a committee are prescriptive and belong to Congress.

### B. The OCC’s Final Rule

The OCC issued the first final rule under the Act on October 21, 2026, effective with the Act on January 18, 2027.[^78] The rule adds an internal audit function reporting to the audit committee or board, interest rate risk reporting to the board, board review of insider transactions, and board approval of the information security program.[^79] It caps single-counterparty exposure at 40 percent of reserves, excluding the government, custodians, and centrally cleared repo, and it requires at least 5 percent in demand deposits or Federal Reserve balances.[^80] The board must give the first AML certification, but after that the BSA officer may sign,[^81] so that the board signs once and may then hand the job to the officer it is supposed to oversee. The capital rule, too, is modest, requiring the greater of $5 million or the amount in the approval conditions for three years and then capital “commensurate” with risk, but never less than $5 million,[^82] or about $110 million across the industry in 2027 against $5.5 billion under a 2 percent alternative the OCC rejected.[^83] That capital is sized to fund an orderly wind-down and is far too small to cover a loss on the reserve.

Although commenters asked for a chief risk officer, the agency said it “is not requiring permitted payment stablecoin issuers to have additional named roles at this time” and asked only for “a qualified individual responsible for the program.”[^84] In the 195-page release, independent directors and risk committees appear once, in a footnote about citizenship,[^85] and “corporate governance” and “fit and proper” do not appear at all.[^86] Nor do the Federal Reserve’s and the NCUA’s pending proposals, or the FDIC’s final rule, use “independent director” or “risk committee.”[^87]

### C. How Money Market Funds Are Governed

A government money market fund holds cash, Treasury bills, and Treasury repo, promises a stable dollar, and redeems on demand. So does a GENIUS issuer, and Circle’s reserve is mostly such a fund.[^88] Congress saw the resemblance and amended the Investment Company Act to provide that a permitted issuer is not an investment company;[^89] in doing so it declined to apply fund law, and with it the fund board, and it put nothing in the board’s place.

The Investment Company Act requires that at least 40 percent of a fund’s board be independent,[^90] and Rule 2a-7 requires the board to adopt stress-testing procedures for the fund’s liquidity and to receive the results.[^91] A board is not a fail-safe, as the Reserve Primary Fund showed; it had a board, held Lehman debt, a permissible asset, and broke the buck on September 16, 2008, after which more than $250 billion left money funds within days.[^92] After March 2020 the SEC relied mostly on hard rules, raising minimum liquidity to 25 percent daily and 50 percent weekly and removing the power to gate redemptions.[^93] GENIUS already supplies hard rules on the asset side. What hard rules cannot do is make the leftover judgments, such as which banks hold the cash, how much sits in a fund, and how holders get paid on a Saturday; fund law assigns judgments like those to the fund’s board, while stablecoin law assigns them to no particular person or body.

The OCC rule makes an issuer test its reserves against a run, but it does not require the issuer’s board to look at the results. Under the rule, an issuer must model how it would meet redemptions under stress and show the OCC that it could turn its reserves into cash in time; the results go to the regulator, and no director has to see them.[^94] At Circle, the one board that does review stress tests is the board of the Circle Reserve Fund, the BlackRock money market fund that holds most of Circle’s reserve, because money market fund rules require it to.[^95] However, that board answers to the fund’s shareholder, which is Circle, and it decides none of the questions a run would turn on: how much of the reserve goes into the fund, which banks hold the rest, and how Circle pays holders over a weekend. Circle’s management makes those decisions, and no rule requires Circle’s own board to review them. As a result, even at the issuer with the strongest governance, the only board that watches the reserve is a fund board created by money market fund law, and that board reviews only the fund’s own holdings.

Banking law reflects the same tenet, since the Federal Reserve requires bank holding companies with $50 billion or more in assets to keep a board risk committee chaired by an independent director, and those with $100 billion or more to appoint a chief risk officer reporting to that committee.[^96] The OCC’s risk governance guidelines for large banks require insured national banks of $50 billion or more to keep a risk governance framework and at least two independent directors.[^97] An uninsured national trust bank that issues stablecoins sits outside them, even though the OCC wrote those guidelines and could have borrowed them. Europe’s MiCA, for its part, lets only credit institutions and e-money institutions, which carry their own governance regimes, issue e-money tokens, and it adds liquidity-policy and stress-testing duties for significant ones.[^98]

### D. How Circle, Tether, and World Liberty Are Governed

Circle is the best case, because its 2026 proxy describes a nine-member board with eight independent directors and a risk committee that approves the enterprise risk framework, including anti-money-laundering, and the appointment and replacement of the chief compliance and risk officer.[^99] That structure comes from Circle’s New York Stock Exchange listing and its own choices, since no stablecoin rule requires it, and it coexists with a CEO who chairs the board, a classified board, and high-vote shares.[^100] Even at Circle, moreover, the board answers to shareholders, and coin holders have no representation on it.

Tether is the opposite case. It moved from the British Virgin Islands to El Salvador in early 2025,[^101] and an ICIJ investigation in August 2026 found that the Salvadoran filings it reviewed gave no indication of Tether’s current ownership composition; its report describes no board.[^102] Even so, the report’s silence does not mean that there is no board, since BDO’s quarterly assurance report is addressed to Tether International’s board of directors.[^103] In August 2026 KPMG issued a clean opinion on Tether International’s 2025 financial statements.[^104] However, the audit says nothing about who decided to put nearly a third of the assets outside the Act’s list, or who could reverse that reserve decision.

Finally, there is the case the new regime produced. In August 2026 the OCC granted preliminary conditional approval of a national trust bank charter for World Liberty Trust Company, which would issue the USD1 stablecoin.[^105] Citing the company’s website, press reports describe the President’s family as owning 38 percent of World Liberty Financial; citing other reporting, they describe a UAE investment firm as owning 49 percent.[^106] Whether those stakes run through to the chartered trust company is exactly what the public cannot check, and when Senator Elizabeth Warren asked at a February hearing whether the application disclosed the UAE firm as a principal shareholder, the Comptroller declined to discuss it.[^107] The public has no continuing right to know who owns a federally chartered issuer of the dollar, and therefore cannot tell whose interests the reserve decision serves.

### E. Why Delaware Law Does Not Fill the Gap

One might respond that corporate law already makes directors responsible for oversight. *In re Caremark* recognized a duty to attempt in good faith to assure that an adequate reporting system exists,[^108] and *Marchand v. Barnhill*, the Blue Bell listeria case, held that a board with no committee or reporting process for food safety, a risk “essential and mission critical” to the company, faced a viable *Caremark* claim.[^109] For an issuer, the freeze decision is a compliance risk of that kind; the reserve decision, however, is harder, because the court in *In re Citigroup* declined to impose liability for failing to monitor business risk, warning against hindsight review of business judgments.[^110] After GENIUS, holding a listed reserve is a legal requirement, so a board with no system for it would face a *Marchand* claim; what remains business risk is the set of judgments inside the permitted list, such as which banks, how much weekend cash, and how much in the fund. Those judgments mostly affect the Treasury market, and they are the judgments Delaware oversight law is unlikely to reach, and if it does it will be surely too late.

The AML cases are on weaker ground since *Stone v. Ritter* affirmed dismissal although AmSouth Bancorporation had paid $50 million in penalties, because the board had a reporting system and saw no red flags,[^111] while *Reiter v. Fairbank* dismissed a claim against Capital One’s directors because twenty-five board reports showed at most “yellow flags of caution.”[^112] Both cases, however, predate *Marchand*, and In re McDonald’s has since extended the oversight duty to officers,[^113] so an issuer whose board has no system at all for reserve or freeze risk looks more like Blue Bell than AmSouth. Even so, officer claims share the limits of director claims, in that they belong to stockholders and they come after the loss.

Three critical features make *Caremark* a poor fit for the gap. First, the *Caremark* duty runs to the corporation and is enforced by stockholders, while coin holders are creditors, and Delaware lets creditors sue derivatively only once the company is insolvent, which usually means after the run.[^114] The Act does give holders first claim on required reserves in insolvency;[^115] however, that priority sorts out the loss after a failure and says nothing beforehand about how the reserve is held. Second, the *Caremark* doctrine is Delaware’s, and Tether is a Salvadoran company. Third, *Caremark* asks whether a board had a reporting system, not what the system must decide or how fast it must decide it. As a result, a regime that leaves the reserve decision and the liquidity decision to whatever system the board adopts has, in my view, moved the question into litigation, years after the loss.

## IV. Freezing Coins

### A. Three Kinds of Freeze

The third public decision is whose coins to stop, and the GENIUS Act requires every issuer to be able to comply, and to comply, with lawful orders to seize, freeze, burn, or block its coins.[^116] Alma Angotti and William Jannace made the general point in 2025 that “the U.S. government relies on the private sector to implement its AML and sanctions compliance requirements,” and that the private sector is now the “sixth domain of warfare.”[^117] An issuer with a freeze function is that front line in its purest form, and Treasury’s 2026 risk assessment notes that illicit actors may also use stablecoins in the last phase of a laundering chain, before conversion to fiat, and that some issuers can bar specific wallet addresses from the coin’s smart contract, “effectively ‘freezing’” the funds.[^118]

The law treats three kinds of freeze differently. The first is blocking, and occurs when a sanctioned person’s coins are in an American issuer’s possession or control, the issuer must block them, and OFAC’s view in the pending rule is that an issuer controls secondary-market coins through its smart contract.[^119] A holder who objects to a block goes to OFAC. The second is a freeze on a lawful order, which every issuer must be able to carry out.[^120] The third is everything else, meaning suspected theft, laundering, or terror finance with no designation or order behind it yet. Even in the first category the issuer judges, under strict liability, whether an unlisted address or entity belongs to a blocked person. In the third category, however, the issuer makes the freeze decision with no government act behind it at all, and it is there that the national security stakes and the governance gap meet.

### B. How Sanctioned Networks Use Stablecoins

Sanctioned states and terror groups move money through dollar stablecoins, most commonly USDT, which means the issuer’s freeze decisions reach them directly.[^121] After the Justice Department, with Tether’s help, shut down the Garantex exchange, a Russian exchange, in March 2025, and U.S. law enforcement froze more than $26 million, the network moved to A7A5, a token tied to the ruble.[^122] On October 1, 2026, Treasury designated the A7 network a significant transnational criminal organization used by the Central Bank of Iran, the IRGC, and proxies such as Hamas.[^123] FinCEN’s explains how the token works: A7A5 cannot be frozen, and it serves as a bridge, since users move value through it into USDT and from USDT into ordinary currency.[^124]

Iran-linked networks show the same reliance. In September 2026 the minority staff of the Senate Permanent Subcommittee on Investigations reported that 84 percent of the sanctioned or seizure-targeted wallets it studied, tied to Iran, Hamas, Hizballah, and the Houthis, transacted entirely or almost entirely in USDT.[^125] The figure overstates the reliance somewhat, because investigators target wallets partly for holding a coin that can be seized, and the report states the views of the subcommittee’s minority staff, not of the subcommittee. In response, Tether said it had helped freeze nearly $550 million of Iran-linked USDT in 2026 alone,[^126] which shows that freezes reach these networks at scale. When the government names a wallet, the issuer must act,[^127] however, for every wallet the government has not named, the issuer decides whether to freeze it and how fast.

Speed and thresholds matter because launderers adapt to freezes. The North Korean thieves behind the $1.5 billion Bybit theft converted part of the proceeds to bitcoin, which has no issuer that could freeze it.[^128] A Royal United Services Institute study from August 2026 found that launderers split transfers into amounts as small as $30,000, so that any one freeze costs them little, and that when a platform holds funds they file customer-service tickets, often through money-mule accounts, to pressure it into releasing them.[^129] Against those tactics, a freeze works only if the issuer acts before the funds move on, watches small transfers as well as large ones, and holds firm when it is pressed to release. The issuer makes each of those choices under its own policy.

### C. How Tether and Circle Decide Freezes

In the third category, the two largest issuers run visibly different policies, and both policies are lawful. Tether reports that its cooperation has led to more than $4.9 billion frozen in total, over $2.4 billion of it with United States authorities.[^130] Circle, however, takes a narrower view: in April 2026 an on-chain investigator alleged that during the Drift exploit about 232 million USDC moved across Circle’s own bridge over roughly six hours without a freeze,[^131] and Circle answered that it freezes assets “when legally required, consistent with the rule of law,”[^132] while its chief executive said it acts at the direction of law enforcement or the courts.[^133]

Neither policy is plainly wrong, since a company that freezes property on its own judgment, without process, invites error and liability, and in a theft a court order arrives after the money is gone. However, the freeze decision is a policy choice with national security consequences, because money not frozen today can reach a sanctioned network tomorrow, as the Garantex and A7 record shows. Yet nothing in the Act or the OCC rule requires the freeze policy to be written, board-approved, disclosed, or measured against a response time.

The rules being written now confirm the gap, since the joint FinCEN and OFAC proposal would require the ability to block and freeze in secondary markets but proposes not to require issuers to monitor secondary-market activity or file suspicious activity reports on it.[^134] Issuers identify only the institutions that mint and redeem, and every other holder is a wallet address,[^135] so how hard an issuer looks is a management decision. Treasury’s March 2026 report to Congress recommended a digital asset “hold law” giving a safe harbor to institutions that temporarily hold assets tied to suspected illegal activity, a tool it called “particularly useful” for payment stablecoins.[^136]

## V. What Regulators Can Do Now

Under section 20, the GENIUS Act takes effect on January 18, 2027.[^137] The OCC and the FDIC have issued final rules, while the Federal Reserve, NCUA, Treasury, FinCEN, and OFAC rules remain proposals, and every agency missed the statute’s one-year deadline.[^138]

My position is that the OCC’s rule tells management what procedures to follow but never requires the board to decide anything, and that the other agencies should not copy it. For the reasons given in Part III.A, three changes are within the agencies’ reach before the effective date. First, the board should give the section 5(i) certification every year, and FinCEN’s final rule should drop the option that lets senior management approve the program in the board’s place, as Transparency International’s comment urged in substance.[^139] Second, the board should approve a written policy for the lawful-order freezes that section 4(a)(6) already requires, including what the issuer does when law enforcement asks for a freeze before any order has issued; freezes the issuer makes on its own, with no government request or order behind them, are a question for Congress. Third, the board or a committee of it should receive the stress tests the OCC already requires and approve the reserve and liquidity policy. None of these changes adds a capital charge or an asset restriction, and each one says who decides the statute already requires.

Congress has also left the issuer’s board alone, which is why the agency rules are the only place to fix the gap before the Act takes effect. The CLARITY Act, the market structure bill, passed the House in July 2025,[^140] failed cloture in the Senate in September 2026, 49 to 50,[^141] and dies on January 3, 2027, unless it is enacted first. It put its governance mandates on exchanges, brokers, and dealers,[^142] and its one governance provision aimed at issuers, a management internal-control requirement,[^143] was struck by the Senate substitute.[^144] Both the House and the Senate Banking Committee regulated the assets and the intermediaries and never reached the issuer’s board.

## VI. The Proposal

The proposal puts each of the three decisions before the issuer’s board, and the duties grow with the issuer’s size. Every issuer would disclose its owners; issuers above $10 billion, the line at which the Act moves state issuers toward federal oversight, would need the risk committee, the board certification, and the freeze policy; and issuers above $50 billion, the Act’s line for audited financial statements, would also need a chief risk officer.[^145] Today only USDT and USDC exceed $50 billion, but the $2 trillion market the Secretary expects would push other issuers over both lines. The duties would sit with the licensed issuer’s board or, for a subsidiary, with a committee of the parent’s board that has authority over it.

### A. A Board Risk Committee

Every covered issuer should keep a board risk committee chaired by an independent director, with a majority of independent members and at least one member with liquidity-risk experience at a large financial firm. The committee would approve the reserve policy, including concentration limits by asset class and by bank and repo counterparty, approve the policy for meeting redemptions outside banking hours, and receive quarterly stress tests that model a run alongside repo-market stress. The committee would decide how much same-day cash to hold above the OCC’s 5 percent floor, how much may sit at any one bank, which is a diversification standard the Act names and the OCC set only at 40 percent,[^146] and how much may sit in repurchase agreements cleared through a sponsoring dealer.

The committee’s value is that it must set numbers in advance and be held responsible for the. Silicon Valley Bank had a board risk committee, and the Federal Reserve found that both the board and management failed to manage the bank’s risks, and that reports of interest rate limit breaches reached the risk committee without reaching the full board or changing the bank’s course.[^147] The proposal requires the committee to fix numbers in advance, chiefly a same-day cash floor sized to a stated weekend run and counting only cash the issuer can actually move on a weekend, and to file those numbers with its regulator. A breach would require prompt notice to the regulator and a cure plan, and a knowing breach would support removal. Circle’s $3.3 billion at SVB, about 8 percent of its reserve, sat well below any plausible single-bank cap, so a concentration limit wouldn’t have caught it, but that money could be reached only on business days, and a weekend floor would have forced the committee to decide in advance whether it counted.

Admittedly, the evidence on board governance at financial firms is mixed. Banks whose boards leaned toward shareholders’ interest in higher returns did worse in the 2007 to 2008 crisis,[^148] while bank holding companies with a strong, independent risk management function had lower tail risk and performed better.[^149] For that reason the proposal centers on a committee that makes named decisions and a risk officer only it can remove, and the duty described below runs to holders, whose interest in safety is the one those shareholder-oriented boards discounted.

At an issuer above $50 billion, a chief risk officer would report to the committee and could be removed only with its approval, as the OCC’s large-bank guidelines already provide at large national banks.[^150] Committee members could be removed mid-term only on notice to the regulator, and independence would be measured against any controlling holder as well as against management, with no exception for issuers controlled by a single holder, of the kind stock exchange rules give controlled companies. The committee is modeled on Regulation YY, the Federal Reserve rule that requires large bank holding companies to keep a board risk committee, and on Rule 2a-7, which governs money market funds, adapted to an entity that holds a money fund’s assets and redeems on demand like a bank.[^151]

The committee’s members would owe a statutory duty, when they approve the reserve and liquidity policy, to put holders’ claim to redemption at par ahead of stockholders’ interest in yield. Without that duty the committee answers to stockholders, whose appetite for yield is the pressure the committee exists to resist. This conflict is built into the Act, which bars paying holders interest, so that reserve yield goes to the issuer and to the distribution partners, or more specifically the shareholders it shares revenue with.[^152] The duty, however, would be enforced by the regulator and a knowing breach would let the regulator remove the director and bar the director from the industry, a power the Act already provides, with no private right of action.[^153] This design also avoids tension with Delaware, because *Gheewalla* lets creditors enforce directors’ duties only on insolvency, and a federal duty enforced only by the regulator changes nothing about who may sue in Delaware.[^154] A regulator would review process, asking whether the committee had the stress tests before it and set its numbers with par in view, much as the business judgment rule asks whether a board was informed. On insolvency, holders already take the required reserves ahead of every other claimant;[^155] the duty would apply the same priority while the issuer is still solvent, when the committee sets the reserve policy.

### B. Annual Board Certification

The board should give the annual AML and sanctions certification every year, with no option to delegate it. New York requires each regulated institution, trust companies like Paxos, to file a board resolution or a senior officer’s compliance finding on its monitoring program each April.[^156] New York found that Paxos had failed to escalate red flags about its partner Binance, the distributor of Binance USD, to senior management and its board, and Paxos paid a $26.5 million penalty and committed $22 million to remediation.[^157] A board that has to certify each year would have had to ask before signing whether any partner carried unresolved red flags. A director who signed despite a known flag would take on the false-statement exposure the Act already attaches to the certification. [^158] Albeit, that exposure is narrow, because whether a program is reasonably designed is a matter of judgment. The rule therefore works mainly by making directors ask that question before they sign, with the threat of prosecution being secondary.

### C. A Board-Approved Freeze Policy

Each covered issuer should adopt a board-approved freeze policy for freezes with no government order behind them, stating when it will freeze without a court order, how quickly it will act on a credible request from law enforcement or a victim, and how a holder can contest a freeze. The board would set the standard and the response times, and management would freeze. The procedure for contesting a freeze should be public, but the rest of the policy should go only to the OCC, FinCEN, and OFAC. Published thresholds would show launderers how to stay under them, which the RUSI study finds they already try to do, and details about law enforcement requests could reveal suspicious activity reports, which an institution may not disclose.[^159] At least once a year, the issuer should report to those agencies how many freeze requests it received, how long it took to act, and how much value moved while it decided. Congress should also enact the safe harbor Treasury recommended, which would protect an issuer from liability when it freezes coins in good faith under its written policy.[^160] The Senate’s CLARITY substitute contained a version of that safe harbor, temporary holds of up to thirty days, extendable by another 150 days on a qualified written request, with protection from private suits, that expressly covered stablecoin issuers,[^161] and it should not die with the bill.

### D. Ownership Disclosure

Every issuer, of any size, should publicly disclose each person who directly or indirectly owns or controls 10 percent or more of it, and any change in those holdings. The OCC already requires every director, executive officer, and 10 percent shareholder to file biographical and financial reports with the application,[^162] so the proposal makes public information the OCC already collects. A public company must disclose holders of more than 5 percent of its voting stock,[^163] and an issuer whose coins price, settle, and freeze dollars should at least disclose the owners its regulator already knows. There is a clear sanctions reason as well. Under OFAC’s 50 percent rule, an entity owned 50 percent or more in the aggregate by blocked persons is itself blocked, so a platform that cannot see who owns an issuer cannot rule out dealing with a blocked one.[^164]

### E. How to Enact It, and Reaching Tether

The holder duty, the committee’s structure, and the policy for freezes without a government order are jobs for Congress, most cleanly through an amendment to section 4, and until Congress acts, the agencies can do the part described in Part V. Either way, however, a proposal that binds only American issuers would bind Circle, which already does most of it, and miss Tether, which supplies most of the evidence in this paper. In January 2026 Tether launched USAT, a separate coin for the American market issued by Anchorage Digital Bank, a federally regulated bank,[^165] and USAT would come under the proposal through its issuer’s board, but USDT would not. For USDT, the Act does offer two option that regulators can exercise. First, a foreign issuer may serve the American market only if Treasury finds its home regime comparable, “including, in particular, the requirements under section 4(a),”[^166] so if section 4 carried the governance duties, comparability would carry them too. Second, no American platform may offer a foreign coin unless its issuer complies with lawful orders, on pain of a designation that cuts it off from American trading,[^167] and Treasury should treat a board-approved freeze policy as part of that compliance. Neither option, however, reaches a foreign issuer that gives up the American market; sanctions, custody rules, and correspondent access still can, but they are blunt tools that act on the firm as a whole rather than on how it decides.

## VII. Objections

### A. The 2026 Drawdown Shows the System Works

Between its May 2026 peak and mid-November, stablecoin supply fell by about $27 billion, including 2026’s steepest weekly decline, and both major coins stayed within about a tenth of a cent of par.[^168] That clearly demonstrates orderly redemptions, spread over months, with plentiful bills and calm repo funding, can be met without stress. However, it does not show what happens when redemptions are sudden, concentrated in one issuer, and arrive when dealers are strained, the last being the condition under which the BIS study found bill prices most sensitive to stablecoin flows; its authors also warned, without estimating it, that forced selling in a run could push prices down further.[^169] Nor does it show what happens over a weekend, which matters because Silicon Valley Bank failed on a Friday morning.

### B. The Market Already Supplies Governance

Circle shows that issuers can adopt strong governance without a mandate, and Tether’s first full audit suggests that market pressure can work, so one might ask why the law should mandate what the leaders already do. The answer is that the mandate is for the issuers that would not adopt strong governance on their own, and Part III.D shows how little the public can see of those issuers. A regime that depends on each issuer’s choices will have the governance of its least careful large issuer, and the government relies on the reserves of all of them.

## Conclusion

The United States chose not to issue a digital dollar and to let private companies issue one backed by its debt. The GENIUS Act regulates the sort of debt a issuer may hold for the reserve decision, says little about the liquidity decision, and requires the capability for the freeze decision, but it does not say who makes any of the three.

When the next run comes, or the next sanctioned network finds the on-ramp, someone will be asked who decided. Today the answer is management, under a policy the board may never have approved, certified by an officer the board may never have reviewed. In my view, the government should not take a golden share in these companies, because a government with a vote would push issuers to hold more bills and less cash, and cash is what pays holders at par in a run. It can, however, ask for the next best thing, which is a board that makes the reserve decision, the liquidity decision, and the freeze decision the government is counting on. The OCC can require the board approvals now, and Congress should do the rest.

[^1]: BDO Advisory Servs. S.r.l., *Assurance Report According to ISAE 3000R on the Financials Figures and Reserves Report of Tether International, S.A. de C.V.* (Oct. 30, 2026), attached to Tether Int’l, S.A. de C.V., *Financial Figures and Reserves Report as of 30 September 2026*, at 4 & n.4 (Oct. 30, 2026), <https://assets.ctfassets.net/vyse88cgwfbl/7nQYtcoP9GxIUFSyro2dGK/8d0521470b9e99c8c0831019cabea4ee/ISAE_3000R_-_Opinion_Tether_International_Financial_Figure_30-09-2026.pdf> [*hereinafter Tether Reserves Report*].

[^2]: U.S. Dep’t of the Treasury, Treasury International Capital, *Major Foreign Holders of Treasury Securities (Table 5)* (Sept. 2026 data), <https://ticdata.treasury.gov/resource-center/data-chart-center/tic/Documents/slt_table5.html> (last visited Dec. 8, 2026) [*hereinafter TIC Table 5*].

[^3]: *See* Spencer Woodman, *The $200 Billion Company You Can’t Look Inside*, Int’l Consortium of Investigative Journalists (Aug. 7, 2026), <https://www.icij.org/investigations/coin-laundry/the-200-billion-company-you-cant-look-inside/>. Tether does not appear as a line in Treasury’s table, which attributes holdings by custodial country. The comparison places Tether’s directly held bills against each country’s total holdings, so it understates Tether’s position if anything.

[^4]: Press Release, U.S. Dep’t of the Treasury, *Statement from U.S. Secretary of the Treasury Scott Bessent on Enactment of the GENIUS Act* (July 18, 2025), <https://home.treasury.gov/news/press-releases/sb0197>.

[^5]: Stephen I. Miran, Governor, Bd. of Governors of the Fed. Rsrv. Sys., *A Global Stablecoin Glut: Implications for Monetary Policy*, Remarks at the BCVC Summit 2025, Harvard Club of New York City (Nov. 7, 2025), <https://www.federalreserve.gov/newsevents/speech/miran20251107a.htm>.

[^6]: *See* Guiding and Establishing National Innovation for U.S. Stablecoins Act, Pub. L. No. 119-27, § 4(a)(1)(A), 139 Stat. 419, 425–26 (2025) (codified at 12 U.S.C. §§ 5901–5916) [*hereinafter* GENIUS Act].

[^7]: *See* Alma Angotti & William Jannace, *Anti-Money Laundering Compliance: A Matter of National Security* 14 (Glob. Fin. Mkts. Inst. 2025), <https://www.gfmi.com/wp-content/uploads/2025/08/2025-AML-Compliance-A-Matter-of-National-Security.pdf> (observing that “the U.S. government relies on the private sector to implement its AML and sanctions compliance requirements”).

[^8]: GENIUS Act § 4(a)(3)(B), 139 Stat. at 427.

[^9]: *See infra* Part III.A.

[^10]: *See In re Caremark Int’l Inc. Derivative Litig.*, 698 A.2d 959, 970 (Del. Ch. 1996); *Marchand v. Barnhill*, 212 A.3d 805, 822, 824 (Del. 2019).

[^11]: *See infra* Part III.E.

[^12]: *See infra* Part VI (collecting sources).

[^13]: Exec. Order No. 14,178, §§ 1(a)(v), 5, 90 Fed. Reg. 8647, 8647, 8649 (Jan. 31, 2025).

[^14]: *Id.* § 5(a), 90 Fed. Reg. at 8649.

[^15]: *Id.* § 1(a)(v), 90 Fed. Reg. at 8647.

[^16]: *See generally id.*

[^17]: 21st Century ROAD to Housing Act, Pub. L. No. 119-101, § 1101, 140 Stat. 846, 983 (2026) (codified at 12 U.S.C. § 423); *see* Press Release, H. Comm. on Fin. Servs., *21st Century ROAD to Housing Act Becomes Law* (July 11, 2026), <https://financialservices.house.gov/news/documentsingle.aspx?DocumentID=411189>.

[^18]: Exec. Order No. 14,178, § 1(a)(ii), 90 Fed. Reg. at 8647.

[^19]: GENIUS Act, 139 Stat. 419.

[^20]: Exec. Order No. 14,178, § 1(a)(ii), 90 Fed. Reg. at 8647.

[^21]: *Statement from U.S. Secretary of the Treasury Scott Bessent on Enactment of the GENIUS Act*, *supra* note 4.

[^22]: Scott Bessent, Sec’y of the Treasury, *Parallel Prosperity: Strengthening the Treasury Market to Build America’s Golden Age*, Remarks Before the Treasury Market Conference (Nov. 12, 2025), <https://home.treasury.gov/news/press-releases/sb0314>.

[^23]: Miran, *supra* note 5, n.6 and accompanying text (citing Marina Azzimonti & Vincenzo Quadrini, *Digital Assets and the Exorbitant Dollar Privilege*, 114 AEA Papers & Proc. 153 (2024)).

[^24]: Exec. Order No. 14,178, § 1(a)(v), 90 Fed. Reg. at 8647.

[^25]: Niall Ferguson, *Ferguson’s Law: Debt Service, Military Spending, and the Fiscal Limits of Power* (Hoover Inst., History Working Paper No. 202502, Feb. 21, 2025), <https://www.hoover.org/research/fergusons-law-debt-service-military-spending-and-fiscal-limits-power>.

[^26]: Cong. Budget Off., *Monthly Budget Review: Summary for Fiscal Year 2024*, at 5 tbl.3 (Nov. 8, 2024), <https://www.cbo.gov/publication/60843>.

[^27]: *See* Bessent, *supra* note 22.

[^28]: Nellie Liang & Brent Neiman, *Stablecoins After GENIUS: Private Money, Public Debt, and the Global Dollar* 23–25 (Aug. 2026) (prepared for *The American Economy in a New Era* (Melissa S. Kearney & Luke Pardue eds., Aspen Inst.)), <https://www.brookings.edu/wp-content/uploads/2026/10/Liang_Neiman.pdf>.

[^29]: Treasury Borrowing Advisory Comm., *Digital Money* 8, 11 (Apr. 30, 2025), <https://home.treasury.gov/system/files/221/TBACCharge2Q22025.pdf>.

[^30]: *See* GENIUS Act § 4(a)(1)(A), 139 Stat. at 425–26.

[^31]: Nellie Liang & William C. Dudley, *Next Steps for GENIUS Payment Stablecoins*, Brookings Inst. pt. I & box 1 (Mar. 3, 2026), <https://www.brookings.edu/articles/next-steps-for-genius-payment-stablecoins/>.

[^32]: *See* GENIUS Act § 4(a)(1)(A), 139 Stat. at 425–26.

[^33]: *See* Bessent, *supra* note 22.

[^34]: *See* GENIUS Act § 4(a)(6)(B), 139 Stat. at 430.

[^35]: *See infra* Part II.A.

[^36]: *See* U.S. Steel Corp., Current Report (Form 8-K), at Introductory Note (June 25, 2025), <https://www.sec.gov/Archives/edgar/data/1163302/000110465925062586/tm2518973d1_8k.htm>.

[^37]: *See* Press Release, Intel Corp., *Intel and Trump Administration Reach Historic Agreement to Accelerate American Technology and Manufacturing Leadership* (Aug. 22, 2025), <https://www.intc.com/news-events/press-releases/detail/1748/intel-and-trump-administration-reach-historic-agreement>.

[^38]: *See infra* Part III.A.

[^39]: Milos Djukanovic, *Stablecoin Supply Snapshot: $288.87B, −1.41% in Week to 16 Nov 2026*, Stablecoin Insider (Nov. 16, 2026), <https://stablecoininsider.org/stablecoin-supply-snapshot-2026-11-16/> (relaying DefiLlama data); *see also* GNcrypto, *Stablecoin Supply Posts 2026’s Steepest Weekly Decline* (Nov. 8, 2026), <https://www.gncrypto.news/news/stablecoin-supply-2026-steepest-weekly-decline/> (relaying DefiLlama data) (reporting a 2026 peak of $315.54 billion on May 17, 2026).

[^40]: Djukanovic, *supra* note 39 (shares as of Nov. 16, 2026; Tether’s report of $183.5 billion outstanding is as of Sept. 30, 2026).

[^41]: *Tether Reserves Report*, *supra* note 1, at 4.

[^42]: Circle Internet Grp., Inc., *USDC Reserve Report* (Oct. 2026) (with Independent Accountants’ Report; management assertion dated Nov. 25, 2026) (unpaginated) (reporting dates Oct. 23 and Oct. 30, 2026), <https://6778953.fs1.hubspotusercontent-na1.net/hubfs/6778953/USDCAttestationReports/2026/2026%20USDC_Examination%20Report%20October%2026.pdf> [*hereinafter USDC Reserve Report*]; Circle, *Transparency & Stability*, <https://www.circle.com/transparency> (last visited Dec. 8, 2026) (identifying the Circle Reserve Fund as an SEC-registered Rule 2a-7 government money market fund managed by BlackRock).

[^43]: U.S. Dep’t of the Treasury, Bureau of the Fiscal Serv., *Monthly Statement of the Public Debt of the United States* tbl. I (Oct. 31, 2026), <https://fiscaldata.treasury.gov/datasets/monthly-statement-public-debt/> (reporting $7,381,670.7 million of marketable bills outstanding, of which $7,381,282.1 million held by the public). The calculation divides Tether’s directly held bills at September 30, 2026 ($122.84 billion), *see Tether Reserves Report*, *supra* note 1, at 4, plus the Treasuries Circle held directly ($1.89 billion) and through the Circle Reserve Fund ($25.40 billion) at October 30, 2026, *see USDC Reserve Report*, *supra* note 42, by bills outstanding at October 31, 2026. The dates differ by up to one month.

[^44]: *Compare Tether Reserves Report*, *supra* note 1, at 4 ($122.8 billion of U.S. Treasury bills), *with TIC Table 5*, *supra* note 2 (Sept. 2026 col., row “Of Which: Foreign Official Treasury Bills”) (foreign official holdings of bills of $288.5 billion).

[^45]: GENIUS Act § 4(a)(1)(A), 139 Stat. at 425–26.

[^46]: *See* GENIUS Act § 4(a)(1)(A), (a)(4)(A), 139 Stat. at 425–28; Implementing the Guiding and Establishing National Innovation for U.S. Stablecoins Act for the Issuance of Stablecoins by Entities Subject to the Jurisdiction of the Office of the Comptroller of the Currency, 91 Fed. Reg. 67,000, 67,179 (Oct. 23, 2026) (to be codified at 12 C.F.R. § 15.11(c)(2)) [*hereinafter* OCC Final Rule] (40 percent single-counterparty limit, excluding the United States government, custodians, and centrally cleared repurchase agreements; 5 percent minimum in demand deposits or Federal Reserve balances).

[^47]: 12 U.S.C. § 1821(a)(1)(E).

[^48]: Chuan Du, Ria Sonawane & Cy Watsky, *In the Shadow of Bank Runs: Lessons from the Silicon Valley Bank Failure and Its Impact on Stablecoins*, FEDS Notes § 1 (Dec. 17, 2025), <https://doi.org/10.17016/2380-7172.3958>.

[^49]: *Id.* § 1.1.

[^50]: *Joint Statement by Treasury, Federal Reserve, and FDIC* (Mar. 12, 2023), <https://www.federalreserve.gov/newsevents/pressreleases/monetary20230312b.htm>; *see* 12 U.S.C. § 1823(c)(4)(G).

[^51]: *Special Assessment Pursuant to Systemic Risk Determination*, 88 Fed. Reg. 83,329 (Nov. 29, 2023) (to be codified at 12 C.F.R. pt. 327).

[^52]: GENIUS Act § 4(a)(1)(A)(ii), 139 Stat. at 425.

[^53]: *See Tether Reserves Report*, *supra* note 1, at 4 (author’s calculation: about 31 percent of reserves in categories outside the Act’s list, counting term reverse repurchase agreements, since the Act lists only overnight repurchase agreements).

[^54]: *See infra* Part III.A.

[^55]: *USDC Reserve Report*, *supra* note 42 (author’s calculation).

[^56]: Kenechukwu Anadu et al., *Stablecoins and (Non)Crypto Shocks: A 2026 Update*, Liberty St. Econ. (July 31, 2026), <https://libertystreeteconomics.newyorkfed.org/?p=44264>.

[^57]: OCC Final Rule, 91 Fed. Reg. at 67,179.

[^58]: Rashad Ahmed & Iñaki Aldasoro, *Stablecoins and Safe Asset Prices* 1, 5–6, 30 (Bank for Int’l Settlements, Working Paper No. 1270, May 2025, rev. June 2026), <https://www.bis.org/publ/work1270.htm>.

[^59]: *See* Liang & Neiman, *supra* note 28, at 18.

[^60]: *Tether Reserves Report*, *supra* note 1, at 4.

[^61]: *See* OCC Final Rule, 91 Fed. Reg. at 67,179; *USDC Reserve Report*, *supra* note 42 (author’s calculation: 5 percent of $70.5 billion of USDC outstanding).

[^62]: GENIUS Act § 4(a)(1)–(2), 139 Stat. at 425–27.

[^63]: *Id.* § 4(a)(1)(B)–(C), 139 Stat. at 426.

[^64]: *Id.* § 4(a)(3), 139 Stat. at 427 (incorporating the penalties of 18 U.S.C. § 1350(c)).

[^65]: GENIUS Act § 2(16), 139 Stat. at 421 (defining “lawful order”); *id.* § 4(a)(5)(A), (a)(6)(B), 139 Stat. at 429–30.

[^66]: *Id.* § 4(f)(1), 139 Stat. at 438.

[^67]: *Id.* § 5(c)(3), 139 Stat. at 440.

[^68]: *Id.* § 4(a)(5)(A)(i), 139 Stat. at 429.

[^69]: *Id.* § 5(i)(1), (3)(B), 139 Stat. at 442–43.

[^70]: *See generally* GENIUS Act, 139 Stat. 419. The enacted text never uses the phrase “board of directors”; it mentions directors only in §§ 2(13), 4(f), and 5(c), 139 Stat. at 420, 438, 440, and the only internal officers it assigns a duty are the chief executive and chief financial officers, who certify the monthly reserve report under § 4(a)(3)(B), 139 Stat. at 427. It also never uses “independent director,” “audit committee,” “risk committee,” “risk officer,” or “clawback.”

[^71]: 12 C.F.R. § 21.21(c)(1) (2026).

[^72]: Permitted Payment Stablecoin Issuer Anti-Money Laundering/Countering the Financing of Terrorism Program and Sanctions Compliance Program Requirements, 91 Fed. Reg. 18,582, 18,602, 18,664 (proposed Apr. 10, 2026) (proposed 31 C.F.R. § 1033.210(d)) [*hereinafter* PPSI Proposal]. 33

[^73]: GENIUS Act § 6(b)(3), 139 Stat. at 445.

[^74]: *Id.* § 4(a)(4)(A), 139 Stat. at 427–28.

[^75]: *Id.* § 5(g), 139 Stat. at 442.

[^76]: *Id.* § 4(a)(4)(A)(iii)–(iv), 139 Stat. at 427–28.

[^77]: *Loper Bright Enters. v. Raimondo*, 603 U.S. 369, 402, 412–13 (2024).

[^78]: OCC Final Rule, 91 Fed. Reg. at 67,000 (effective Jan. 18, 2027).

[^79]: *Id.* at 67,181–83.

[^80]: *Id.* at 67,179.

[^81]: *Id.* at 67,184.

[^82]: *Id.* at 67,192.

[^83]: *Id.* at 67,170–71.

[^84]: *Id.* at 67,076; *id.* at 67,183 (to be codified at 12 C.F.R. § 15.13(b)(2)).

[^85]: *Id.* at 67,007 n.24.

[^86]: *See generally id.* (author’s full-text search of the release).

[^87]: Implementing the Federal Reserve Board’s Responsibilities Under the GENIUS Act, 91 Fed. Reg. 61,580 (proposed Sept. 29, 2026); Approval Requirements for Issuance of Payment Stablecoins by Subsidiaries of FDIC-Supervised Insured Depository Institutions and GENIUS Act Requirements and Standards for FDIC-Supervised Permitted Payment Stablecoin Issuers and Insured Depository Institutions, 91 Fed. Reg. 82,356 (Dec. 14, 2026) (final rule); Implementing the Guiding and Establishing National Innovation for U.S. Stablecoins Act for the Issuance of Stablecoins by Entities Subject to the Jurisdiction of the National Credit Union Administration, 91 Fed. Reg. 28,956 (proposed May 18, 2026) (author’s full-text searches of each release).

[^88]: Circle, *Transparency & Stability*, *supra* note 42 (reserve data as of Dec. 3, 2026).

[^89]: GENIUS Act § 17(b), 139 Stat. at 462.

[^90]: Investment Company Act of 1940 § 10(a), 15 U.S.C. § 80a-10(a).

[^91]: 17 C.F.R. § 270.2a-7(g)(8)(i)–(ii) (2026).

[^92]: Eva Su, Cong. Rsch. Serv., IF11320, *Money Market Mutual Funds: A Financial Stability Case Study* (updated Mar. 24, 2020), <https://www.everycrsreport.com/reports/IF11320.html>.

[^93]: Money Market Fund Reforms; Form PF Reporting Requirements for Large Liquidity Fund Advisers; Technical Amendments to Form N-CSR and Form N-1A, 88 Fed. Reg. 51,404, 51,405, 51,409–10, 51,434 (Aug. 3, 2023).

[^94]: OCC Final Rule, 91 Fed. Reg. at 67,182.

[^95]: *See* 17 C.F.R. § 270.2a-7(g)(8) (2026); *USDC Reserve Report*, *supra* note 42.

[^96]: 12 C.F.R. §§ 252.22(a)(4)(ii), 252.33(a)(4)(ii), (b)(3)(ii) (2026).

[^97]: OCC Guidelines Establishing Heightened Standards for Certain Large Insured National Banks, Insured Federal Savings Associations, and Insured Federal Branches, 12 C.F.R. pt. 30, app. D, §§ I.E.1, I.E.5, II.A, III.D (2026).

[^98]: Regulation (EU) 2023/1114 of the European Parliament and of the Council of 31 May 2023 on Markets in Crypto-Assets, arts. 45(3)–(4), 48(1)(a), 58(1), 2023 O.J. (L 150) 40.

[^99]: Circle Internet Grp., Inc., Proxy Statement (Schedule 14A), at 18, 26, 29, 35 (Apr. 1, 2026), <https://www.sec.gov/Archives/edgar/data/1876042/000187604226000112/crcl-20260401.htm>.

[^100]: *Id.* at 18, 27, 29.

[^101]: Woodman, *supra* note 3.

[^102]: *Id.*

[^103]: *Tether Reserves Report*, *supra* note 1, at 1 (BDO assurance report).

[^104]: Yogita Khatri, *Tether Says KPMG Issued “Clean” Opinion in First Full Audit of USDT Issuer’s Financials*, The Block (Aug. 13, 2026, 3:04 PM EDT), <https://www.theblock.co/news/business/2026-08-13-tether-kpmg-first-full-audit-usdt-clean-opinion-411760>.

[^105]: Gabrielle Saulsbery, *World Liberty Nabs Conditional OCC Charter*, Banking Dive (Aug. 17, 2026), <https://www.bankingdive.com/news/world-liberty-gets-occ-conditional-charter-approval-trump/828035/>.

[^106]: *Id.* (citing reporting by Reuters and The Wall Street Journal).

[^107]: *Update from the Prudential Regulators: Rightsizing Regulation to Promote American Opportunity*: Hearing Before the S. Comm. on Banking, Hous., & Urb. Affs., 119th Cong. (Feb. 26, 2026); *see* Press Release, S. Comm. on Banking, Hous., & Urb. Affs. (Minority), *At Hearing, OCC Comptroller Gould Says He Will Consider Warren Request to Review World Liberty Financial Bank Application* (Feb. 26, 2026), <https://www.banking.senate.gov/newsroom/minority/at-hearing-occ-comptroller-gould-says-he-will-consider-warren-request-to-review-world-liberty-financial-bank-application>.

[^108]: *Caremark*, 698 A.2d at 970.

[^109]: *Marchand*, 212 A.3d at 822, 824.

[^110]: *In re Citigroup Inc. S’holder Derivative Litig.*, 964 A.2d 106, 123–26, 130–31 (Del. Ch. 2009).

[^111]: *Stone ex rel. AmSouth Bancorporation v. Ritter*, 911 A.2d 362, 365–66, 370, 373 (Del. 2006).

[^112]: *Reiter ex rel. Capital One Fin. Corp. v. Fairbank*, No. 11693-CB, 2016 WL 6081823, at \*13 (Del. Ch. Oct. 18, 2016).

[^113]: *In re McDonald’s Corp. S’holder Derivative Litig.*, 289 A.3d 343, 349–50 (Del. Ch. 2023).

[^114]: *N. Am. Cath. Educ. Programming Found., Inc. v. Gheewalla*, 930 A.2d 92, 101–03 (Del. 2007).

[^115]: GENIUS Act § 11(a)(1)–(2), 139 Stat. at 457.

[^116]: *Id.* §§ 2(16)(A), 4(a)(6)(B), 139 Stat. at 421, 430.

[^117]: Angotti & Jannace, *supra* note 7, at 15.

[^118]: U.S. Dep’t of the Treasury, *2026 National Money Laundering Risk Assessment* 52–53 (Mar. 2026), <https://home.treasury.gov/system/files/246/2026-NMLRA.pdf>.

[^119]: PPSI Proposal, 91 Fed. Reg. at 18,588–89.

[^120]: GENIUS Act § 2(16), 139 Stat. at 421 (defining “lawful order”); *id.* § 4(a)(5)(A), (a)(6)(B), 139 Stat. at 429–30.

[^121]: *See infra* notes 122–129 and accompanying text.

[^122]: Press Release, U.S. Dep’t of Just., *Garantex Cryptocurrency Exchange Disrupted in International Operation* (Mar. 7, 2025), <https://www.justice.gov/opa/pr/garantex-cryptocurrency-exchange-disrupted-international-operation>; Press Release, U.S. Dep’t of the Treasury, *Treasury Sanctions Cryptocurrency Exchange and Network Enabling Sanctions Evasion and Cyber Criminals* (Aug. 14, 2025), <https://home.treasury.gov/news/press-releases/sb0225>.

[^123]: Press Release, U.S. Dep’t of the Treasury, *Operation Economic Outcast Takes Unprecedented Action Against Sanctions Evasion Network Used by Iran* (Oct. 1, 2026), <https://home.treasury.gov/news/press-releases/sb0644>.

[^124]: Proposal of Special Measure Prohibiting the Transmittal of Funds Regarding Transactions Involving the A7 Network’s Sub-Agents, 91 Fed. Reg. 63,208, 63,214 (proposed Oct. 5, 2026) (to be codified at 31 C.F.R. pt. 1010).

[^125]: Letter from Sen. Richard Blumenthal, Ranking Member, Permanent Subcomm. on Investigations, to Hon. Todd Blanche, Att’y Gen., U.S. Dep’t of Just. 1 (Sept. 28, 2026), <https://www.hsgac.senate.gov/wp-content/uploads/2026-09-28-Letter-from-Sen-Blumenthal-to-AG-Blanche.pdf> (enclosing Minority Staff of S. Permanent Subcomm. on Investigations, *Tethered to Terrorism: Crypto & Iran’s Shadow Banking Network* (2026)).

[^126]: Felix Ng, *Tether Says It Helped Freeze $550M in Iran-Linked USDT This Year*, Cointelegraph (Sept. 29, 2026), <https://cointelegraph.com/news/tether-says-it-helped-freeze-550m-in-iran-linked-usdt-this-year>.

[^127]: *See supra* Part IV.A.

[^128]: Fed. Bureau of Investigation, Pub. Serv. Announcement No. I-022625-PSA, *North Korea Responsible for $1.5 Billion Bybit Hack* (Feb. 26, 2025), <https://www.ic3.gov/PSA/2025/PSA250226>.

[^129]: Allison Owen & Noémi També, Royal United Servs. Inst., *North Korean Crypto-to- Fiat Activity* 9–12 (RUSI Research Paper, Aug. 2026).

[^130]: Ng, *supra* note 126.

[^131]: RT Watson, *Blockchain Sleuth ZachXBT Accuses Circle of Slow USDC Freezes Across More than $420 Million in “Illicit Funds”*, The Block (Apr. 3, 2026, 11:00 AM EDT), <https://www.theblock.co/post/396296/blockchain-sleuth-zachxbt-accuses-circle-slow-usdc-freezes-420-million-illicit-funds>.

[^132]: *Id.*

[^133]: Kyle Torpey, *Circle CEO Addresses Lack of Stablecoin Freezes During Crypto Thefts*, Gizmodo (Apr. 14, 2026), <https://gizmodo.com/circle-ceo-addresses-lack-of-stablecoin-freezes-during-crypto-thefts-2000745968>.

[^134]: PPSI Proposal, 91 Fed. Reg. at 18,592.

[^135]: *See* Wharton Blockchain & Digit. Asset Project, *The Stablecoin Toolkit, Part I: Financial and Market Dimensions* 34 (Jan. 2026).

[^136]: U.S. Dep’t of the Treasury, *Report to Congress from the Secretary of the Treasury on Innovative Technologies to Counter Illicit Finance Involving Digital Assets* 27 (Mar. 2026), <https://home.treasury.gov/system/files/246/GENIUS-Act-Illicit-Finance-Innovation-Congressional-Report-March-2026.pdf> [*hereinafter Treasury Hold Law Report*].

[^137]: GENIUS Act § 20, 139 Stat. at 466; *see* OCC Final Rule, 91 Fed. Reg. at 67,000.

[^138]: GENIUS Act § 13(a), 139 Stat. at 459; David L. Beam et al., *OCC Finalizes GENIUS Act Rulemaking*, Mayer Brown (Nov. 4, 2026), <https://www.mayerbrown.com/en/insights/publications/2026/11/occ-finalizes-genius-act-rulemaking>; Press Release, Fed. Deposit Ins. Corp., *FDIC Board Approves Final Rule Implementing the GENIUS Act* (Dec. 10, 2026), <https://www.fdic.gov/news/press-releases/2026/fdic-board-approves-final-rule-implementing-genius-act>.

[^139]: Letter from Transparency Int’l U.S. to Fin. Crimes Enf’t Network, Comment on Permitted Payment Stablecoin Issuer Anti-Money Laundering/Countering the Financing of Terrorism Program and Sanctions Compliance Program Requirements, Docket No. FINCEN-2026-0100, RIN 1506-AB73, at 6 (June 9, 2026), <https://us.transparency.org/app/uploads/2026/06/6.9.26-TI-US-Comment-on-GENIUS-Rule.pdf>.

[^140]: Digital Asset Market Clarity Act of 2025, H.R. 3633, 119th Cong. (as passed by House, July 17, 2025) (Roll Call Vote No. 199); 171 Cong. Rec. H3373–97, H3449 (daily ed. July 17, 2025).

[^141]: H.R. 3633, 119th Cong. (as reported by S. Comm. on Banking, Hous., & Urb. Affs., June 1, 2026) (Calendar No. 423); 172 Cong. Rec. S4706 (daily ed. Sept. 15, 2026) (Record Vote No. 234).

[^142]: Digital Asset Market Clarity Act of 2025, H.R. 3633, 119th Cong. §§ 404, 406 (as passed by House, July 17, 2025).

[^143]: *Id.* § 512 (amending GENIUS Act § 4(a)(3) to add a new subparagraph (D)).

[^144]: H.R. 3633, 119th Cong. § 512 (as reported by S. Comm. on Banking, Hous., & Urb. Affs., June 1, 2026) (Calendar No. 423) (striking the House text).

[^145]: GENIUS Act §§ 4(a)(10), 4(d), 139 Stat. at 431–32, 436–37.

[^146]: *Id.* § 4(a)(4)(A)(iii), 139 Stat. at 427; OCC Final Rule, 91 Fed. Reg. at 67,179.

[^147]: Bd. of Governors of the Fed. Rsrv. Sys., *Review of the Federal Reserve’s Supervision and Regulation of Silicon Valley Bank* i, 48–49, 62 (Apr. 2023).

[^148]: Andrea Beltratti & René M. Stulz, *The Credit Crisis Around the Globe: Why Did Some Banks Perform Better?*, 105 J. Fin. Econ. 1, 1 (2012).

[^149]: Andrew Ellul & Vijay Yerramilli, *Stronger Risk Controls, Lower Risk: Evidence from U.S. Bank Holding Companies*, 68 J. Fin. 1757, 1757 (2013).

[^150]: 12 C.F.R. pt. 30, app. D, § I.E.7(c) (2026).

[^151]: 12 C.F.R. §§ 252.22(a)(3)–(4), (b)(3), 252.33(b)(3) (2026); 17 C.F.R. § 270.2a-7(g)(1)–(2), (g)(8) (2026).

[^152]: GENIUS Act § 4(a)(11), 139 Stat. at 432.

[^153]: *Id.* § 6(b)(3), 139 Stat. at 445.

[^154]: *See Gheewalla*, 930 A.2d at 101–03.

[^155]: GENIUS Act § 11(a)(1), 139 Stat. at 457.

[^156]: N.Y. Comp. Codes R. & Regs. tit. 3, § 504.4 (2026).

[^157]: *In re Paxos Tr. Co., LLC*, Consent Order ¶¶ 10, 19, 49, 52 (N.Y. Dep’t Fin. Servs. Aug. 7, 2025), <https://www.dfs.ny.gov/system/files/documents/2025/08/ea20250807-co-paxos-trust-co.pdf>; *see also* Press Release, N.Y. Dep’t Fin. Servs., *Superintendent Adrienne A. Harris Secures $48.5 Million Settlement with Paxos Trust Company for Anti-Money Laundering Deficiencies and Diligence Failures with Relation to Binance Partnership* (Aug. 7, 2025), <https://www.dfs.ny.gov/reports_and_publications/press_releases/pr20250806>.

[^158]: *See* GENIUS Act § 5(i)(3)(B), 139 Stat. at 443 (making knowingly false certifications punishable under 18 U.S.C. § 1001); *In re Paxos Tr. Co., LLC*, Consent Order ¶¶ 10, 19.

[^159]: 31 U.S.C. § 5318(g)(2).

[^160]: *Treasury Hold Law Report*, *supra* note 136, at 27.

[^161]: H.R. 3633, 119th Cong. § 305(a)–(b) (as reported by S. Comm. on Banking, Hous., & Urb. Affs., June 1, 2026), <https://www.govinfo.gov/content/pkg/BILLS-119hr3633rs/html/BILLS-119hr3633rs.htm>.

[^162]: OCC Final Rule, 91 Fed. Reg. at 67,177, 67,187.

[^163]: 17 C.F.R. § 229.403(a) (2026).

[^164]: Publication of Revised Guidance on Entities Owned by Persons Whose Property and Interests in Property Are Blocked, 79 Fed. Reg. 47,726, 47,726 (Aug. 14, 2014); *see also* PPSI Proposal, 91 Fed. Reg. at 18,589.

[^165]: RT Watson, *Tether Officially Launches “Made in America” USAT Stablecoin as Mass TradFi Adoption Looms*, The Block (Jan. 27, 2026, 9:33 AM EST), <https://www.theblock.co/post/387210/tether-officially-launches-made-in-america-usat-stablecoin-as-mass-tradfi-adoption-looms>.

[^166]: GENIUS Act § 18(a)(1), (b)(1), 139 Stat. at 463–64.

[^167]: *Id.* §§ 3(b)(2), 8(a)–(b), 139 Stat. at 423–24, 450–52.

[^168]: GNcrypto, *supra* note 39 (relaying DefiLlama data and CoinGecko prices); Djukanovic, *supra* note 39 (relaying DefiLlama data) (author’s calculation of the decline from $315.54 billion on May 17, 2026 to $288.87 billion on Nov. 16, 2026).

[^169]: Ahmed & Aldasoro, *supra* note 58, at 6–7, 36.
