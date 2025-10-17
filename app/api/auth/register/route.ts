import { NextRequest, NextResponse } from 'next/server'
import { db } from '@/lib/db'
import { hashPassword, generateToken, setAuthCookie } from '@/lib/auth'
import { sendEmail, getWelcomeEmailTemplate } from '@/lib/email'
import { registerSchema } from '@/lib/validations'
import { createApiResponse, createApiError } from '@/lib/utils'

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    const validatedData = registerSchema.parse(body)

    // Check if user already exists
    const existingUser = await db.user.findUnique({
      where: { email: validatedData.email },
    })

    if (existingUser) {
      return NextResponse.json(
        createApiError('User with this email already exists'),
        { status: 400 }
      )
    }

    // Hash password
    const hashedPassword = await hashPassword(validatedData.password)

    // Create user
    const user = await db.user.create({
      data: {
        name: validatedData.name,
        email: validatedData.email,
        password: hashedPassword,
        phone: validatedData.phone,
        address: validatedData.address,
      },
      select: {
        id: true,
        name: true,
        email: true,
        role: true,
        phone: true,
        address: true,
        createdAt: true,
      },
    })

    // Generate JWT token
    const token = generateToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    })

    // Set auth cookie
    setAuthCookie(token)

    // Send welcome email (don't wait for it)
    sendEmail({
      to: user.email,
      subject: 'Welcome to UniCart!',
      html: getWelcomeEmailTemplate(user.name),
    }).catch(console.error)

    return NextResponse.json(
      createApiResponse(
        {
          user,
          token,
        },
        'Registration successful'
      ),
      { status: 201 }
    )
  } catch (error: any) {
    console.error('Registration error:', error)

    if (error.name === 'ZodError') {
      return NextResponse.json(
        createApiError('Validation failed', 400, error.errors),
        { status: 400 }
      )
    }

    return NextResponse.json(
      createApiError('Registration failed. Please try again.'),
      { status: 500 }
    )
  }
}
