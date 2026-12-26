// Keep short action names visible. The longer explanation stays accessible
// to keyboard and pointer users, including when a control changes state.
const actions={
 'hub:watchdesk':['Service watch','See which bank services have been disrupted or restored'],
 'hub:watch':['Watchlist','Manage alerts for banks, places and threat groups'],
 'hub:groups':['Threat groups','Explore cases associated with each threat group'],
 'hub:finance':['Money trail','Explore losses by country, date and currency'],
 'hub:compare':['Compare','Compare incidents across two time periods'],
 'hub:console':['Import log','Check when sources were last processed'],
 'hub:api':['API','Open the research API and data exports'],
 'hub:room':['War room','Start a tour of recent incidents'],
 'hub:analyst':['Chat','Ask the incident analyst about a case'],
 'hub:palette':['Commands','Search commands and shortcuts (⌘ K)'],
 'go:Overview':['Overview','Return to the globe and latest reports'],
 'go:Workspace':['Workspace','Open the research workspace'],
 'go:Incidents':['Incidents','Browse individual cases and their sources'],
 'go:Analytics':['Analytics','Explore incident counts and financial impact'],
 'go:Insights':['Insights','Compare patterns in the selected incidents'],
 'go:News':['News','Read the latest reports and their sources'],
 'go:Outlook':['Outlook','View projected reporting trends by country'],
 'desk:brief':['Brief','Read the daily briefing'],
 export:['Export','Download the current selection as CSV'],
 banklist:['Banks','Find a bank and open its profile'],
 filters:['Filters','Filter incidents by date, location and attack type'],
 method:['Method','See how reports and figures are counted'],
 share:['Share','Copy a link to this view'],
 poll:['Refresh','Check for new log entries'],
 wallFull:['Fullscreen','Toggle fullscreen view'],
 nextRoom:['Next','Go to the next incident'],
 endRoom:['Exit','Leave the incident tour'],
 addWatch:['Follow','Add this selection to the watchlist'],
 prev:['Previous','Go to the previous page'],next:['Next','Go to the next page'],
 close:['Close'],dismiss:['Dismiss'],submitQuestion:['Send','Send your question to the incident analyst']
}
export function actionLabel(action,label){
 if(action.startsWith('follow:'))return [label.startsWith('Unfollow')?'Unfollow':'Follow',label]
 if(action.startsWith('ask:'))return ['Ask',label]
 if(action==='tickerPause')return [label.startsWith('Play')?'Play':'Pause',label]
 if(action==='sound')return [label.startsWith('Mute')?'Mute':'Sound',label]
 if(action==='history')return [label.startsWith('Latest')?'Latest':'History',label]
 if(action==='country')return [label==='All locations'?'Locations':label,'Choose a country or region']
 if(action==='cat')return [label==='Attack types'?'Attacks':label,'Choose an attack type']
 if(action==='dates')return [label,'Choose the date range']
 if(action==='alltime')return [label,'Show incidents from '+(label==='AI era'?'the AI era':'all years')]
 if(action==='banks')return [label==='Banks only'?'Banks only':'All sectors',label]
 return actions[action]||[label,label]
}
