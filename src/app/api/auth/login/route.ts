import { NextRequest, NextResponse } from 'next/server';
import dbConnection from '@/lib/database';
import User from '@/database/models/users';
import { loginSchema } from '@/schemas/authSchemas';

export async function POST(request: NextRequest) {
    try {
        // Connect to database
        await dbConnection();

        // Get data from body
        const body = await request.json();

        // Validate with Yup
        try {
            await loginSchema.validate(body);
        } catch (error: any) {
            return NextResponse.json(
                { error: error.message || 'Validation error' },
                { status: 400 }
            );
        }

        const { username, password } = body;

        // Find user in database
        const user = await User.findOne({
            username: username.toLowerCase().trim()
        });

        // Validate if user exists
        if (!user) {
            return NextResponse.json(
                { error: 'Invalid username or password' },
                { status: 401 }
            );
        }

        // Validate password (without hash for now)
        // TODO: Implement bcrypt when passwords are hashed
        if (user.password !== password) {
            return NextResponse.json(
                { error: 'Invalid username or password' },
                { status: 401 }
            );
        }

        // Validate if user is active
        if (!user.isActive) {
            return NextResponse.json(
                { error: 'Account is inactive. Contact administrator.' },
                { status: 403 }
            );
        }

        // Successful login - return user data (without password)
        return NextResponse.json(
            {
                success: true,
                user: {
                    id: user._id.toString(),
                    username: user.username,
                    name: user.name,
                    email: user.email,
                    cc: user.cc,
                    role: user.role,
                    isActive: user.isActive,
                },
            },
            { status: 200 }
        );

    } catch (error) {
        console.error('Login error:', error);
        return NextResponse.json(
            { error: 'Error interno del servidor' },
            { status: 500 }
        );
    }
}

