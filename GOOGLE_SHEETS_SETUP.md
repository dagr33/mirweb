# Google Sheets Setup Guide

## Step 1: Create Your Google Sheet

1. Go to [Google Sheets](https://sheets.google.com)
2. Create a new spreadsheet
3. Set up your columns in the first row (header):

| ID | Category | Title | Excerpt | Author | ReadTime | Image | Featured |
|----|----------|-------|---------|--------|----------|-------|----------|
| 1  | POLITICS | The response has been huge | A wonderful serenity... | JOHN MULLER | 10 MIN READ | main | TRUE |
| 2  | LIFESTYLE | Another great article | Description here... | JANE DOE | 5 MIN READ | city | FALSE |

### Column Details:
- **ID**: Unique number for each article
- **Category**: POLITICS, LIFESTYLE, SPORTS, etc.
- **Title**: Article headline
- **Excerpt**: Short description (optional)
- **Author**: Author name (optional)
- **ReadTime**: e.g., "10 MIN READ" (optional)
- **Image**: Image identifier (optional)
- **Featured**: TRUE or FALSE (determines main article)

## Step 2: Make Your Sheet Public

1. Click **Share** button in the top right
2. Under "General access", select **Anyone with the link**
3. Set permission to **Viewer**
4. Click **Done**
5. Copy the **Sheet ID** from the URL:
   ```
   https://docs.google.com/spreadsheets/d/SHEET_ID_HERE/edit
   ```

## Step 3: Get Google API Key

1. Go to [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select existing one
3. Go to **APIs & Services** > **Credentials**
4. Click **Create Credentials** > **API Key**
5. Copy the API key
6. Go to **APIs & Services** > **Library**
7. Search for "Google Sheets API" and enable it

## Step 4: Configure Your Application

1. Copy `.env.example` to `.env`:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` file and add your credentials:
   ```
   GOOGLE_API_KEY=your_actual_api_key
   GOOGLE_SHEET_ID=your_sheet_id_from_url
   GOOGLE_SHEET_RANGE=Sheet1!A2:H100
   PORT=5000
   ```

3. Save the file

## Step 5: Restart Your Server

```bash
npm install
npm start
```

Your articles will now be loaded from Google Sheets!

## Testing

Visit http://localhost:5000/api/articles to see the data from your Google Sheet.

## Troubleshooting

- **Empty data**: Check if your sheet is public and the range is correct
- **API error**: Verify your API key and that Google Sheets API is enabled
- **Wrong format**: Make sure columns are in the correct order (A-H)
