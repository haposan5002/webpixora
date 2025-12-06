import { NextRequest, NextResponse } from 'next/server'

// Mock packages data
const mockPackages = [
  {
    id: 'paket-sahabat',
    name: 'Paket Sahabat',
    description: 'Paket hemat untuk foto produk dengan 6 foto profesional',
    price: 25000,
    photo_count: 6,
    duration_hours: 2,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  },
  {
    id: 'paket-hemat',
    name: 'Paket Hemat',
    description: 'Paket value untuk foto produk dengan 10 foto profesional',
    price: 35000,
    photo_count: 10,
    duration_hours: 3,
    is_active: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-01T00:00:00Z'
  }
]

export async function GET(request: NextRequest) {
  try {
    return NextResponse.json({
      success: true,
      packages: mockPackages
    })

  } catch (error) {
    console.error('Error fetching packages:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'price', 'photo_count', 'duration_hours']
    for (const field of requiredFields) {
      if (body[field] === undefined || body[field] === null) {
        return NextResponse.json(
          { error: `Field ${field} is required` },
          { status: 400 }
        )
      }
    }

    // Create new package
    const newPackage = {
      id: `pkg_${Date.now()}`,
      name: body.name,
      description: body.description || '',
      price: body.price,
      photo_count: body.photo_count,
      duration_hours: body.duration_hours,
      is_active: body.is_active !== undefined ? body.is_active : true,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }

    console.log('Mock package created:', newPackage)

    return NextResponse.json({
      success: true,
      package: newPackage,
      message: 'Package created successfully (mock)'
    })

  } catch (error) {
    console.error('Error creating package:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}