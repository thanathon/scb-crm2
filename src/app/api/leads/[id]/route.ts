/**
 * Individual Lead API Routes
 * Handles operations for specific leads
 */

import { NextRequest, NextResponse } from 'next/server'
import { LeadService } from '@/app/leads/services/lead-service'

interface RouteParams {
  params: {
    id: string
  }
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const lead = await LeadService.getLeadById(params.id)
    
    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      )
    }
    
    return NextResponse.json(lead)
  } catch (error) {
    console.error('Error fetching lead:', error)
    return NextResponse.json(
      { error: 'Failed to fetch lead' },
      { status: 500 }
    )
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const body = await request.json()
    
    // TODO: Implement individual lead update
    // const updatedLead = await LeadService.updateLead(params.id, body)
    
    return NextResponse.json(
      { message: 'Lead update not implemented yet' },
      { status: 501 }
    )
  } catch (error) {
    console.error('Error updating lead:', error)
    return NextResponse.json(
      { error: 'Failed to update lead' },
      { status: 500 }
    )
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    // TODO: Implement individual lead deletion
    // await LeadService.deleteLead(params.id)
    
    return NextResponse.json(
      { message: 'Lead deletion not implemented yet' },
      { status: 501 }
    )
  } catch (error) {
    console.error('Error deleting lead:', error)
    return NextResponse.json(
      { error: 'Failed to delete lead' },
      { status: 500 }
    )
  }
}
