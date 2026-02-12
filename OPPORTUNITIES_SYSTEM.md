# Opportunities System Documentation

## Overview
NGOs can now post volunteer opportunities that are stored in MongoDB and displayed to all registered volunteers in real-time.

## Features

### For NGOs
- Post new opportunities with detailed information
- Save drafts for later completion
- Automatic storage in MongoDB
- Toast notifications for feedback
- Form validation

### For Volunteers
- View all active opportunities
- Real-time updates when new opportunities are posted
- Search and filter opportunities
- Sort by newest or soonest
- Apply to opportunities
- See detailed information including:
  - Title and description
  - NGO name
  - Category
  - Required skills
  - Location
  - Dates
  - Number of volunteers needed
  - Perks and benefits

## Database Schema

### Opportunities Collection
```typescript
{
  _id: ObjectId
  ngoId: string              // NGO user ID
  ngoName: string            // NGO organization name
  ngoEmail: string           // NGO contact email
  title: string              // Opportunity title
  description: string        // Detailed description
  category: string           // Education, Health, Environment, etc.
  skillsRequired: string[]   // Array of required skills
  location: string           // Physical location or "Remote"
  locationType: 'city' | 'remote'
  duration: 'short-term' | 'long-term' | 'event-based'
  volunteersNeeded: number   // Total volunteers needed
  volunteersApplied: number  // Current applications count
  perks: string[]            // Benefits offered
  startDate: Date            // Opportunity start date
  endDate: Date              // Opportunity end date
  status: 'active' | 'closed' | 'draft'
  createdAt: Date
  updatedAt: Date
}
```

## API Endpoints

### GET /api/opportunities
Fetch opportunities with optional filters

**Query Parameters:**
- `ngoId` - Filter by NGO
- `status` - Filter by status (active, closed, draft)
- `category` - Filter by category
- `location` - Search by location (case-insensitive)

**Response:**
```json
{
  "success": true,
  "opportunities": [...]
}
```

### POST /api/opportunities
Create a new opportunity

**Request Body:**
```json
{
  "ngoId": "string",
  "ngoName": "string",
  "ngoEmail": "string",
  "title": "string",
  "description": "string",
  "category": "string",
  "skillsRequired": ["skill1", "skill2"],
  "location": "string",
  "locationType": "city",
  "duration": "short-term",
  "volunteersNeeded": 10,
  "perks": ["Certificate", "Meals"],
  "startDate": "2024-02-15",
  "endDate": "2024-02-20",
  "status": "active"
}
```

**Response:**
```json
{
  "success": true,
  "opportunity": {...}
}
```

### PUT /api/opportunities
Update an existing opportunity

**Request Body:**
```json
{
  "opportunityId": "string",
  "title": "Updated Title",
  ...other fields to update
}
```

### DELETE /api/opportunities
Delete an opportunity

**Query Parameters:**
- `opportunityId` - ID of opportunity to delete

## NGO Workflow

### Posting an Opportunity

1. Navigate to "Post Opportunity" in NGO dashboard
2. Fill in the form:
   - Title (required)
   - Description (required)
   - Category (required)
   - Skills (optional, can add multiple)
   - Location type and location (required)
   - Duration type
   - Number of volunteers needed (required)
   - Perks (optional, checkboxes)
   - Start and end dates (required)
3. Click "Post Opportunity" or "Save as Draft"
4. Opportunity is saved to MongoDB
5. Toast notification confirms success
6. Form resets for next opportunity

### Draft vs Active

**Draft:**
- Status: 'draft'
- Not visible to volunteers
- Can be edited later
- Minimal validation

**Active:**
- Status: 'active'
- Visible to all volunteers
- Full validation required
- Appears in volunteer feeds immediately

## Volunteer Workflow

### Viewing Opportunities

1. Navigate to volunteer dashboard
2. See top 3 opportunities in "Nearby Opportunities"
3. Click "View All Opportunities" to see complete list
4. Use search bar to filter by keywords
5. Sort by "Newest" or "Soonest"

### Opportunity Card Information

Each opportunity card shows:
- Title and category badge
- NGO name
- Description (truncated)
- Date range
- Location
- Volunteer count (applied/needed)
- Required skills (up to 3, with "+X more")
- Perks (up to 2)
- Apply button

### Applying to Opportunities

1. Click "Apply" button on opportunity card
2. System checks if user is logged in
3. Application is submitted (TODO: implement full application flow)
4. NGO receives notification
5. Application appears in NGO's Application Management

## Features in Detail

### Search Functionality
- Real-time search as you type
- Searches across:
  - Opportunity title
  - NGO name
  - Category
- Case-insensitive matching

### Sorting Options
- **Newest**: Most recently posted opportunities first
- **Soonest**: Opportunities starting soonest first

### Skills Display
- Shows up to 3 skills as badges
- Displays "+X more" if more than 3 skills
- Color-coded badges for visual clarity

### Perks Display
- Shows up to 2 perks with checkmark
- Helps volunteers understand benefits
- Encourages applications

### Empty States
- Loading state while fetching
- Empty state when no opportunities
- Helpful messages guide users

## Integration Points

### With User System
- NGO ID from logged-in user
- NGO name and email auto-filled
- Volunteer ID for applications

### With Application System
- Apply button creates application
- Updates volunteersApplied count
- Links to Application Management

### With Chat System
- NGOs can message applicants
- Volunteers can ask questions
- Context-aware conversations

## Future Enhancements

### For NGOs
- Edit posted opportunities
- Close opportunities early
- View analytics per opportunity
- Duplicate opportunities
- Bulk operations

### For Volunteers
- Advanced filters (date range, skills, location radius)
- Save favorite opportunities
- Get notifications for matching opportunities
- Calendar integration
- Share opportunities

### System-Wide
- Image uploads for opportunities
- Map view of opportunities
- Skill matching algorithm
- Recommendation system
- Rating and reviews
- Volunteer badges and achievements

## Testing

### Test Posting an Opportunity
1. Log in as NGO
2. Go to "Post Opportunity"
3. Fill all required fields
4. Click "Post Opportunity"
5. Verify toast notification
6. Check MongoDB for new document

### Test Viewing Opportunities
1. Log in as Volunteer
2. Go to dashboard
3. Verify opportunities appear
4. Test search functionality
5. Test sorting options
6. Click "View All"

### Test Real-Time Updates
1. Open volunteer dashboard
2. In another window, post opportunity as NGO
3. Refresh volunteer dashboard
4. Verify new opportunity appears

## Troubleshooting

### Opportunities not appearing
- Check MongoDB connection
- Verify opportunity status is 'active'
- Check browser console for errors
- Ensure API endpoint is accessible

### Post button not working
- Verify all required fields are filled
- Check user is logged in
- Check browser console for errors
- Verify MongoDB write permissions

### Search not working
- Check search query state
- Verify filter logic
- Test with different keywords
- Check case sensitivity
