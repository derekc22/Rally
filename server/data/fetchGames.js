const RSSParser = require('rss-parser');
const parser = new RSSParser();
const fs = require('fs');
slugify = require('slugify');



let rssURLs = [
    // 'https://usctrojans.com/calendar.ashx/calendar.rss?sport_id=4&_=cm64nawwb00013baruqzd6srw', // Men's Basketball
    // 'https://usctrojans.com/calendar.ashx/calendar.rss?sport_id=1&_=cm64tjwqi00013bavzj41jhx6', // Men's Baseball
    'https://usctrojans.com/calendar.ashx/calendar.rss?sport_id=2&_=cm64tknvy00013baaovqucki5', // Men's Football
    
    // 'https://usctrojans.com/calendar.ashx/calendar.rss?sport_id=12&_=cm64thkwu00013bb1jf1czilz' // Women's Basketball
]


async function fetchRSSFeed(rssURL) {
  
  try {
    const feed = await parser.parseURL(rssURL);
    // console.log(feed)

    let filteredFeed = feed.items.map(item => item.title); 

    // Return feed data for further use in your app
    return filteredFeed;


  } catch (error) {
    console.error('Error fetching RSS feed:', error.message);
  }
}



// Function to parse a single game title
function parseGameTitle(title) {
    // Check if the game already happened
    if (title.includes('[W]') || title.includes('[L]')) {
        return null;
    }

    // Extract sport and gender
    const sportGenderRegex = /Trojans\s+(Men's|Women's)\s+(\w+)/;
    const sportGenderMatch = title.match(sportGenderRegex);
    
    if (!sportGenderMatch) {
        return null;
    }

    // Extract school (looking for "at" or "vs")
    const schoolRegex = /vs\s+([^-\n]+?)(?:\s+-|\s*$)/;
    const schoolMatch = title.match(schoolRegex);
    
    if (!schoolMatch) {
        return null;
    }
    const school = schoolMatch[1].trim();

    // Regular expression to match the date and time
    const dateTimeRegex = /(\d{1,2}\/\d{1,2})\s+(\d{1,2}:\d{2}\s+[AP]M)/;
    const dateTimeMatch = title.match(dateTimeRegex);

    if (!dateTimeMatch) {
        return null;
    }

    // Extract basic date and time
    const dateStr = dateTimeMatch[1];
    const timeStr = dateTimeMatch[2];

    // Create a full date string for the current year
    const currentYear = new Date().getFullYear();
    const fullDateStr = `${dateStr}/${currentYear} ${timeStr}`;
    const gameDate = new Date(fullDateStr);

    // Extract full date and time
    const dateString = gameDate.toLocaleDateString('en-US', {
        weekday: 'short',   // "Mon", "Tue", "Wed", etc.
        month: 'short',     // "Jan", "Feb", "Mar", etc.
        day: 'numeric'      // "1", "2", ..., "31"
    });

    const timeString = gameDate.toLocaleTimeString('en-US', {
        timeZone: 'America/Los_Angeles',
        hour: 'numeric',
        minute: '2-digit',
        hour12: true
    });

    // Create slug for the school
    const slug = slugify(school, { lower: true })

    // Create image URL
    const imageURL = `https://rallyimages.s3.us-east-2.amazonaws.com/logos/${slug}.png`

    return {
        sport: sportGenderMatch[2],
        gender: sportGenderMatch[1],
        school: school,
        date: gameDate,
        dateFormatted: [dateString, timeString],
        slug: slug,
        imageURL: imageURL
    };
}

// Function to parse array of game titles
function parseGameSchedule(titles) {
    return titles
        .map(parseGameTitle)
        .filter(game => game !== null);
}








(async function (){
    try {

        let games = (await Promise.all(rssURLs.map(async function(rssURL){
            let filteredFeed = await fetchRSSFeed(rssURL)
            return parseGameSchedule(filteredFeed)
        }))).flat()
        console.log(games)
        // Write to JSON file
        fs.writeFileSync(
            `${__dirname}/games.json`, 
            JSON.stringify(games),
            'utf8'
        );
        console.log('Successfully saved games to games.json');

    } catch (error) {
        console.error('Error saving games to file:', error);
    }
})();



