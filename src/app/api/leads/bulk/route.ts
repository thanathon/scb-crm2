/**
 * Bulk Lead Operations API Routes
 * Handles bulk actions on multiple leads
 */

import { NextRequest, NextResponse } from 'next/server'
import { LeadService } from '@/app/leads/services/lead-service'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const { leadIds, action, value } = body
    
    if (!leadIds || !Array.isArray(leadIds) || leadIds.length === 0) {
      return NextResponse.json(
        { error: 'Lead IDs array is required' },
        { status: 400 }
      )
    }
    
    if (!action) {
      return NextResponse.json(
        { error: 'Action is required' },
        { status: 400 }
      )
    }
    
    const result = await LeadService.bulkUpdateLeads(leadIds, action, value)
    
    return NextResponse.json({
      success: result,
      message: `Bulk ${action} operation completed`,
      affectedCount: leadIds.length
    })
  } catch (error) {
    console.error('Error performing bulk operation:', error)
    return NextResponse.json(
      { error: 'Failed to perform bulk operation' },
      { status: 500 }
    )
  }
}
