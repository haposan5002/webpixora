import { NextRequest, NextResponse } from 'next/server'

// Mock data for development
const mockPackages = [
  {
    id: 'paket-sahabat',
    name: 'Paket Sahabat',
    price: 25000,
    photo_count: 6,
    duration_hours: 2
  },
  {
    id: 'paket-hemat',
    name: 'Paket Hemat',
    price: 35000,
    photo_count: 10,
    duration_hours: 3
  }
]

export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'address', 'sessionDate', 'packageId']
    for (const field of requiredFields) {
      if (!body[field]) {
        return NextResponse.json(
          { error: `Field ${field} is required` },
          { status: 400 }
        )
      }
    }

    // Get package details
    const packageData = mockPackages.find(pkg => pkg.id === body.packageId)
    if (!packageData) {
      return NextResponse.json(
        { error: 'Invalid package selected' },
        { status: 400 }
      )
    }

    // Generate order number
    const orderNumber = `ORD${new Date().toISOString().slice(0,10).replace(/-/g,'')}${String(Math.floor(Math.random() * 1000)).padStart(3, '0')}`

    // Mock order creation
    const mockOrder = {
      id: `order_${Date.now()}`,
      order_number: orderNumber,
      user_id: null,
      package_id: body.packageId,
      customer_name: body.name,
      customer_email: body.email,
      customer_phone: body.phone,
      customer_address: body.address,
      session_date: body.sessionDate,
      notes: body.notes || '',
      total_amount: packageData.price,
      status: 'pending',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      packages: packageData
    }

    console.log('Mock order created:', mockOrder)

    return NextResponse.json({
      success: true,
      orderNumber: mockOrder.order_number,
      order: mockOrder,
      message: 'Order created successfully (mock)'
    })

  } catch (error) {
    console.error('Error creating order:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}

export async function GET(request: NextRequest) {
  try {
    // Mock orders data
    const mockOrders = [
      {
        id: 'order_1',
        order_number: 'ORD20240115001',
        customer_name: 'Budi Santoso',
        customer_email: 'budi@example.com',
        customer_phone: '+62 812-3456-7890',
        package_id: 'paket-hemat',
        status: 'pending',
        total_amount: 35000,
        session_date: '2024-01-20',
        created_at: '2024-01-15T10:30:00Z',
        packages: {
          name: 'Paket Hemat',
          price: 35000,
          photo_count: 10,
          duration_hours: 3
        }
      },
      {
        id: 'order_2',
        order_number: 'ORD20240115002',
        customer_name: 'Siti Nurhaliza',
        customer_email: 'siti@example.com',
        customer_phone: '+62 813-5678-9012',
        package_id: 'paket-sahabat',
        status: 'confirmed',
        total_amount: 25000,
        session_date: '2024-01-18',
        created_at: '2024-01-15T14:20:00Z',
        packages: {
          name: 'Paket Sahabat',
          price: 25000,
          photo_count: 6,
          duration_hours: 2
        }
      }
    ]

    return NextResponse.json({
      success: true,
      orders: mockOrders
    })

  } catch (error) {
    console.error('Error fetching orders:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}