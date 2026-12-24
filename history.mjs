// Date is either the event period, discovery, or dated public notice as specified.
// Month precision uses day one only as a sort key. Do not treat it as an observed day.
const source={
 "est": "https://www.ccdcoe.org/uploads/2018/10/legalconsiderations_0.pdf#page=22",
 "boi": "https://www.computerworld.com/article/1583558/bank-of-india-site-hacked-serves-up-22-exploits.html",
 "sk": "https://fsc.go.kr/eng/pr010101/21862",
 "dd": "https://www.justice.gov/usao-sdny/pr/manhattan-us-attorney-announces-charges-against-seven-iranians-conducting-coordinated",
 "post": "https://www.gov.za/news/media-statements/parliament-condemns-bank-heist-16-jan-2012",
 "jp": "https://www.sec.gov/Archives/edgar/data/19617/000119312514362173/d799478d8k.htm",
 "aus": "https://www.gadgets360.com/internet/news/cyber-thieves-exploit-banks-faith-in-swift-transfer-network-840155",
 "tes": "https://www.fca.org.uk/news/press-releases/fca-fines-tesco-bank-failures-2016-cyber-attack",
 "bmo": "https://www.priv.gc.ca/en/opc-actions-and-decisions/investigations/investigations-into-businesses/2021/pipeda-2021-003/",
 "isl": "https://www.dawn.com/news/1442324",
 "mal": "https://timesofmalta.com/article/bank-of-valletta-resumes-operations.701970",
 "co": "https://www.justice.gov/usao-wdwa/pr/seattle-tech-worker-arrested-data-theft-involving-large-financial-services-company",
 "cay": "https://www.caymannational.com/about/news/29-press-release/40-data-hack-at-cayman-national-in-the-isle-of-man",
 "ch": "https://www.bleepingcomputer.com/news/security/development-bank-of-seychelles-hit-by-ransomware-attack/",
 "pac": "https://www.sec.gov/Archives/edgar/data/1423869/000142386921000038/pcb-20211007.htm",
 "flag2": "https://www.sec.gov/files/litigation/admin/2024/33-11343.pdf#page=3"
}
const cases=[
 ['est','2007-05-09','EE','Hansapank and SEB Eesti Ühispank','Disruption','Estonian online banking services disrupted','NATO CCDCOE documents interruptions to two banks in the May campaign. Counted once across the two institutions.','Campaign start'],
 ['boi','2007-08-31','IN','Bank of India','Intrusion','Bank of India public website compromised','Computerworld reported malware distribution from the public site. This report does not establish access to customer accounts.','Report'],
 ['sk','2009-07-07','KR','South Korean banks','Disruption','Seven Korean banks report interrupted internet banking','The Financial Services Commission reported delays and outages across seven banks during July 7–9. It found no illegal transfers or disclosure of private information.','Campaign start'],
 ['dd','2011-12','US','US banks','Disruption','Coordinated denial of service campaign against US financial institutions','The US Justice Department described recurring online banking outages through 2013 in an indictment. This entry groups the campaign.','Approximate start'],
 ['post','2012-01-01','ZA','Postbank','Data theft','South African Parliament reports a Postbank theft','A parliamentary statement described a three-day cyber theft of 42 million rand. The notice does not establish how much was recovered.','Reported start',{stolen:['ZAR',42000000]}],
 ['jp','2014-10-02','US','JPMorgan Chase','Data breach','JPMorgan Chase discloses a breach of contact data','The bank estimated that the incident affected around 76 million households and seven million small businesses. Its filing reported no evidence of compromised account credentials.','Disclosure'],
 ['aus','2015-01-12','EC','Banco del Austro','Intrusion','Fraudulent international transfers at Banco del Austro','Reuters documented USD 12 million in transfers from the bank’s account. The amount transferred does not establish its final loss.','First transfer',{transferred:['USD',12000000]}],
 ['tes','2016-11','GB','Tesco Bank','Intrusion','Tesco Bank current accounts targeted','The UK Financial Conduct Authority said the attackers took GBP 2.26 million. The later regulatory fine is excluded from this figure.','Attack month',{stolen:['GBP',2260000]}],
 ['bmo1','2017-06','CA','Bank of Montreal','Data breach','First of two distinct BMO online banking breaches','Canada’s privacy commissioner identified an initial attack between June and November 2017. The combined customer count for both attacks is excluded to avoid double counting.','First period','bmo'],
 ['bmo2','2017-12','CA','Bank of Montreal','Data breach','Second BMO online banking breach','Canada’s privacy commissioner documented a separate attack in late December 2017. Both incidents appear in the same investigation.','Second period','bmo'],
 ['isl','2018-10-27','PK','BankIslami','Intrusion','BankIslami suspends international payments after unauthorized transactions','Dawn reported a PKR 2.6 million loss and customer account reversals. Reimbursements do not establish recovery from the perpetrators.','Attack',{stolen:['PKR',2600000]}],
 ['mal','2019-02-13','MT','Bank of Valletta','Intrusion','Bank of Valletta suspends services after unauthorized transfers','The bank temporarily suspended operations. The Times of Malta reported EUR 13 million in transfers to overseas accounts.','Interruption',{transferred:['EUR',13000000]}],
 ['co','2019-07-29','US','Capital One','Data breach','Capital One credit application records accessed','The US Justice Department announced an arrest following unauthorized access to stored Capital One application data.','Disclosure'],
 ['cay','2019-11-17','IM','Cayman National Bank (Isle of Man)','Data theft','Cayman National reports theft affecting Isle of Man operations','The bank identified its Isle of Man bank and trust business as affected. Its notice distinguishes their operations from those in the Cayman Islands.','Claim date'],
 ['cl','2020-09-07','CL','BancoEstado','Ransomware','Chilean bank closes branches after ransomware attack','BancoEstado closed branches after an attack over the weekend. The press report also describes a separate incident in Seychelles.','Branch closure','ch'],
 ['ch','2020-09-09','SC','Development Bank of Seychelles','Ransomware','Development Bank of Seychelles reports ransomware','The central bank reported a ransomware incident at the development bank. The date records notification to the regulator.','Notification'],
 ['pac','2021-08-30','US','Pacific City Bank','Data breach','Pacific City Bank detects unusual network activity','The bank subsequently determined an external actor accessed or acquired data. Its SEC filing distinguished that finding from ransomware claims.','Detection'],
 ['flag2','2021-12-03','US','Flagstar Bank','Data breach','Flagstar Bank network breach interrupts operations','A subsequent SEC order covered the December 3–4 breach and resulting interruption of bank operations.','Incident start']
]
export const historical=cases.map(([key,when,c,org,cat,title,impact,basis,extra])=>{
 const link=source[typeof extra==='string'?extra:key],amount=typeof extra==='object'?extra:undefined
 return {id:'H_'+key,org,c:[c],date:when.length===7?when+'-01':when,period:when,basis,cat,title,impact,links:[link],
  confidence:'Reviewed',evidence:basis+' · '+when+' · '+new URL(link).hostname,actor:'Unknown',motive:'Unknown',sector:'Finance',coverage:'Archive',
  ...(amount?{amount,loss:Object.entries(amount).map(([type,[currency,value]])=>currency+' '+value.toLocaleString('en-US')+' '+type).join(' ')}:{})}
})
