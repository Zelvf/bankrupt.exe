import csv,json,re,sys,datetime
def save(f,o):
 with open('public/'+f+'.json','w') as file:json.dump(o,file,ensure_ascii=False,separators=(',',':'))
countries={x['cca2']:[x['name']['common'],x['region'],x['ccn3'],*x['latlng']] for x in json.load(open('node_modules/world-countries/countries.json'))}
save('countries',countries)
def first(t):return t.split(';')[0].strip()
rows=[]
with open(sys.argv[1]) as f:
 for x in list(csv.reader(f))[1:]:
  try:d=datetime.datetime.strptime(x[3],'%d.%m.%Y').date().isoformat()
  except:d=''
  c=list(dict.fromkeys(i for i in x[11].split(';') if i in countries))
  sector=first(x[13]).split(' /')[0].split(' (')[0]
  sub=first(x[14])
  if sub in ['Health','Finance','Transportation','Telecommunications','Energy','Military','Critical Manufacturing','Police','Defence industry']:sector=sub
  sector={'State institutions':'Government','Not available':'Unknown','Corporate Targets':'Business'}.get(sector,sector)
  cat='Ransomware' if 'ransomware' in x[1].lower() else first(x[8]).replace('Not available','Unknown')
  impact=x[2].strip()
  if len(impact)>500:impact=impact[:500].rsplit(' ',1)[0]+'…'
  links=[s for s in x[82].split(';') if s.startswith('https://') and len(s)<450][:4]
  rows.append(dict(id='E'+x[0],title=x[1].strip(),impact=impact,org=first(x[9]),date=d,c=c,sector=sector,cat=cat,actor=first(x[18]),evidence=x[7],links=links,loss=x[65]+' '+x[67]+' (economic impact band)' if x[65] not in ['Not available','None'] else '',confidence='Claim' if 'by attacker' in x[7] else 'Reviewed',motive='Political' if 'with political goals' in x[5] else 'Unknown'))
save('archive',rows)
