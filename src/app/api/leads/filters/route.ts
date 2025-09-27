/**
 * Lead Filter Options API Route
 * Provides filter options for lead management
 */

import { NextRequest, NextResponse } from 'next/server'
import { LeadService } from '@/app/leads/services/lead-service'

export async function GET(request: NextRequest) {
  try {
    const filterOptions = await LeadService.getFilterOptions()
    
    return NextResponse.json(filterOptions)
  } catch (error) {
    console.error('Error fetching filter options:', error)
    return NextResponse.json(
      { error: 'Failed to fetch filter options' },
      { status: 500 }
    )
  }
}
