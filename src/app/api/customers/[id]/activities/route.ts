/**
 * Customer Activities API
 * Secure endpoints for customer activity operations
 */

import { NextRequest, NextResponse } from 'next/server'
import { withAuthorization } from '@/lib/middleware'
import { Permission } from '@/lib/permissions'
import { applySecurityHeaders, InputValidator } from '@/lib/security-headers'
import { createCSRFProtectedResponse } from '@/lib/security'
import { getCustomerService } from '@/lib/services/customer-service'

interface RouteParams {
  params: Promise<{
    id: string
  }>
}

/**
 * GET /api/customers/[id]/activities - Get customer activities with pagination
 * Requires VIEW_CUSTOMERS permission
 */
export const GET = withAuthorization(
  async (request: NextRequest, session, { params }: RouteParams) => {
    try {
      const { id } = await params

      if (!id) {
        return createCSRFProtectedResponse(
          { error: 'Customer ID is required' },
          { status: 400 },
          session.csrfToken
        )
      }

      // Validate customer access permissions
      const customerService = getCustomerService()
      const hasAccess = await customerService.validateCustomerAccess(session.userId, id)
      
      if (!hasAccess) {
        return createCSRFProtectedResponse(
          { error: 'Access denied to this customer' },
          { status: 403 },
          session.csrfToken
        )
      }

      // Parse query parameters
      const url = new URL(request.url)
      const page = parseInt(url.searchParams.get('page') || '1')
      const limit = parseInt(url.searchParams.get('limit') || '20')
      const type = url.searchParams.get('type')?.split(',') || undefined
      const channel = url.searchParams.get('channel')?.split(',') || undefined
      const status = url.searchParams.get('status')?.split(',') || undefined
      const startDate = url.searchParams.get('startDate')
      const endDate = url.searchParams.get('endDate')

      // Fetch activities
      const activitiesData = await customerService.getCustomerActivities(id, {
        page,
        limit,
        type,
        channel,
        status,
        startDate: startDate ? new Date(startDate) : undefined,
        endDate: endDate ? new Date(endDate) : undefined
      })

      return createCSRFProtectedResponse(
        activitiesData,
        { status: 200 },
        session.csrfToken
      )
    } catch (error) {
      console.error('Error fetching customer activities:', error)
      return applySecurityHeaders(NextResponse.json(
        { error: 'Failed to fetch customer activities' },
        { status: 500 }
      ))
    }
  },
  {
    requiredPermissions: Permission.VIEW_CUSTOMERS,
    requireCSRF: false,
  }
)

/**
 * POST /api/customers/[id]/activities - Create new activity
 * Requires EDIT_CUSTOMERS permission
 */
export const POST = withAuthorization(
  async (request: NextRequest, session, { params }: RouteParams) => {
    try {
      const { id } = await params

      if (!id) {
        return createCSRFProtectedResponse(
          { error: 'Customer ID is required' },
          { status: 400 },
          session.csrfToken
        )
      }

      const body = await request.json()

      // Validate input
      const validation = InputValidator.validateRequestBody(body, [
        'type',
        'channel',
        'subject',
        'description',
        'priority'
      ])

      if (!validation.valid) {
        return createCSRFProtectedResponse(
          { error: 'Invalid input', details: validation.errors },
          { status: 400 },
          session.csrfToken
        )
      }

      // Validate customer access permissions
      const customerService = getCustomerService()
      const hasAccess = await customerService.validateCustomerAccess(session.userId, id)
      
      if (!hasAccess) {
        return createCSRFProtectedResponse(
          { error: 'Access denied to this customer' },
          { status: 403 },
          session.csrfToken
        )
      }

      // Create activity
      const newActivity = await customerService.createActivity(id, {
        ...validation.sanitized,
        customerId: id,
        createdBy: session.userId
      })

      return createCSRFProtectedResponse(
        { activity: newActivity },
        { status: 201 },
        session.csrfToken
      )
    } catch (error) {
      console.error('Error creating customer activity:', error)
      return applySecurityHeaders(NextResponse.json(
        { error: 'Failed to create activity' },
        { status: 500 }
      ))
    }
  },
  {
    requiredPermissions: Permission.EDIT_CUSTOMERS,
    requireCSRF: true,
  }
)
