from serpapi import GoogleSearch
import pandas as pd
from dotenv import load_dotenv
from bs4 import BeautifulSoup
import requests
import re
import os

load_dotenv()
api = os.getenv('API_KEY')

# Define search queries that are more likely to find hotels without websites
search_queries = [
    "small hotels",
    "local hotels", 
    "family hotels",
    "budget hotels",
    "guesthouses",
    "motels",
    "inns",
    "bed and breakfast",
    "local accommodations"
]

struct_data = []
location = input("Enter the location: ")

print(f"Searching for hotels without websites in: {location}")

for query in search_queries:
    print(f"Searching for: {query}")
    
    params = {
        "engine": "google_maps",
        "q": f"{query} in {location}",
        "hl": "en",
        "api_key": 'dc5ad5c6fcd7c43d29b7a8953d420e4b1d5b0eaddd04a5137f04d92b55db24df',
        "num": 20,  
    }
    
    try:
        search = GoogleSearch(params)
        results = search.get_dict()
        
        if "local_results" not in results:
            print(f"No results for: {query}")
            continue
            
        for result in results["local_results"]:
            # Only include hotels that have no website or have social media only
            website = result.get("website", "")
            
            # Skip if hotel has a proper website
            if website and website != "no info" and not any(social in website.lower() for social in [
                "facebook.com", "instagram.com", "twitter.com", "linkedin.com", "youtube.com"
            ]):
                continue
                
            # Check if this hotel is already in our list (avoid duplicates)
            hotel_title = result.get("title", "")
            if any(item["title"] == hotel_title for item in struct_data):
                continue
                
            item = {
                "title": result.get("title", "no info"),
                "address": result.get("address", "no info"),
                "phone": result.get("phone", "no info"),
                "website": result.get("website", "no info"),    
                "type": result.get("type", "no info"),
                "search_query": query  # Track which query found this hotel
            }
            struct_data.append(item)
            print(f"Found: {hotel_title}")
            
    except Exception as e:
        print(f"Error searching for {query}: {e}")
        continue
    
    # Add delay between queries to avoid rate limiting
    import time
    time.sleep(2)
df = pd.DataFrame(struct_data)
df.to_excel("hotelswithno_kufri.xlsx", index=False)

print(f"\n{'='*60}")
print(f"SEARCH RESULTS SUMMARY")
print(f"{'='*60}")
print(f"Total hotels found without websites: {len(struct_data)}")
print(f"Location searched: {location}")

if len(struct_data) > 0:
    print(f"\nSample results:")
    print(df.head())
    
    # Show breakdown by search query
    print(f"\nBreakdown by search query:")
    query_counts = df['search_query'].value_counts()
    for query, count in query_counts.items():
        print(f"  {query}: {count} hotelsw")
else:
    print("No hotels without websites found in this location.")

print(f"\n✅ Data saved to 'hotels.xlsx'")
