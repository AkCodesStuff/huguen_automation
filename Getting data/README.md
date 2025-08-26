# Hotel Data Extractor

This Python script uses SerpAPI to search Google Maps for hotels and extract phone numbers for hotels that don't have proper websites or only have social media links.

## Features

- Search for hotels in any location using Google Maps via SerpAPI
- Filter hotels that don't have proper websites
- Identify hotels with only social media links (Facebook, Instagram, etc.)
- Extract phone numbers and other contact information
- Save results in both JSON and CSV formats
- Detailed summary and reporting

## Prerequisites

1. **SerpAPI Account**: You need a SerpAPI account to use this script
   - Sign up at [https://serpapi.com/](https://serpapi.com/)
   - Get your API key from the dashboard

2. **Python 3.7+**: Make sure you have Python 3.7 or higher installed

## Installation

1. **Clone or download the files** to your local machine

2. **Install dependencies**:
   ```bash
   pip install -r requirements.txt
   ```

3. **Set up your API key** (optional):
   - Set environment variable: `SERPAPI_KEY=your_api_key_here`
   - Or provide it when prompted by the script

## Usage

### Basic Usage

Run the script:
```bash
python getData.py
```

The script will prompt you for:
1. **SerpAPI Key** (if not set as environment variable)
2. **Location** to search for hotels (e.g., "New York, NY", "London, UK")
3. **Maximum number of results** (default: 20)

### Example Output

```
Please enter your SerpAPI key: your_api_key_here
Enter the location to search for hotels (e.g., 'New York, NY'): Manhattan, NY
Enter maximum number of results (default 20): 15

Searching for hotels in Manhattan, NY...
Found 15 hotels. Filtering for hotels without proper websites...
Found 8 hotels without proper websites.
Getting detailed information for each hotel...
Processing 1/8: Hotel ABC
Processing 2/8: Hotel XYZ
...

============================================================
HOTEL DATA EXTRACTION SUMMARY
============================================================
Total hotels found: 8
Hotels with phone numbers: 6
Hotels without phone numbers: 2
Hotels with social media links: 3

============================================================
DETAILED RESULTS
============================================================

1. Hotel ABC
   Address: 123 Main St, Manhattan, NY
   Phone: +1-555-123-4567
   Website: https://facebook.com/hotelabc
   Rating: 4.2
   Type: Hotel

2. Hotel XYZ
   Address: 456 Broadway, Manhattan, NY
   Phone: N/A
   Website: N/A
   Rating: 3.8
   Type: Hotel

Extraction completed! Check the generated files for detailed results.
```

## Output Files

The script generates two output files:

1. **`hotels_without_websites.json`** - JSON format with all hotel data
2. **`hotels_without_websites.csv`** - CSV format for easy spreadsheet import

### Data Fields

Each hotel record contains:
- `name` - Hotel name
- `address` - Full address
- `phone` - Phone number (if available)
- `website` - Website URL (if available)
- `rating` - Google rating
- `reviews` - Number of reviews
- `type` - Business type
- `hours` - Operating hours
- `latitude` - GPS coordinates
- `longitude` - GPS coordinates

## How It Works

1. **Search Phase**: Uses SerpAPI to search Google Maps for hotels in the specified location
2. **Filtering Phase**: Filters out hotels that have proper websites (excludes social media links)
3. **Detail Extraction**: Gets detailed information for each filtered hotel
4. **Data Processing**: Extracts phone numbers and other relevant information
5. **Output Generation**: Saves results in multiple formats

## Social Media Detection

The script identifies the following social media platforms:
- Facebook (facebook.com, fb.com)
- Instagram (instagram.com, ig.com)
- Twitter/X (twitter.com, x.com)
- LinkedIn (linkedin.com)
- YouTube (youtube.com)
- TikTok (tiktok.com)
- Snapchat (snapchat.com)
- Pinterest (pinterest.com)
- Reddit (reddit.com)

## Rate Limiting

The script includes built-in delays to respect SerpAPI rate limits:
- 1-second delay between detailed hotel lookups
- Error handling for API request failures

## Troubleshooting

### Common Issues

1. **"Error: SerpAPI key is required!"**
   - Make sure you have a valid SerpAPI key
   - Check your internet connection

2. **"No hotels found!"**
   - Try a different location
   - Check if the location name is correct
   - Verify your API key has sufficient credits

3. **"Error making API request"**
   - Check your internet connection
   - Verify your API key is valid
   - Check SerpAPI service status

### API Limits

- SerpAPI has usage limits based on your plan
- Each search and detail lookup consumes API credits
- Monitor your usage in the SerpAPI dashboard

## Customization

You can modify the script to:
- Add more social media platforms to detect
- Change the output format
- Add additional filtering criteria
- Modify the search parameters

## License

This script is provided as-is for educational and research purposes.

## Support

For issues related to:
- **SerpAPI**: Contact SerpAPI support
- **Script functionality**: Check the troubleshooting section above
- **Python errors**: Ensure you have the correct Python version and dependencies installed 