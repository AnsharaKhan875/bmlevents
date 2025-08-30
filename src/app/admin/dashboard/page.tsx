'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { useBookings } from '@/lib/hooks';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import { format } from 'date-fns';

export default function AdminDashboard() {
  const [bookings, loading] = useBookings();

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-4xl font-headline text-primary">
          Booking Management
        </h1>
        <p className="mt-1 text-muted-foreground">
          View and manage all event bookings to optimize scheduling and
          operations.
        </p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>All Bookings</CardTitle>
          <CardDescription>
            A list of all recent and upcoming bookings.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Booking ID</TableHead>
                <TableHead>Customer</TableHead>
                <TableHead>Venue</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Status</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loading
                ? Array.from({ length: 5 }).map((_, i) => (
                    <TableRow key={i}>
                      <TableCell><Skeleton className="h-4 w-[50px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-[120px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-[150px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-[70px]" /></TableCell>
                      <TableCell><Skeleton className="h-4 w-[90px]" /></TableCell>
                      <TableCell><Skeleton className="h-6 w-[100px] rounded-full" /></TableCell>
                    </TableRow>
                  ))
                : bookings.map((booking) => (
                    <TableRow key={booking.id}>
                      <TableCell className="font-medium">{booking.id}</TableCell>
                      <TableCell>{booking.customerName}</TableCell>
                      <TableCell>{booking.venueName}</TableCell>
                      <TableCell className="capitalize">
                        {booking.venueType}
                      </TableCell>
                      <TableCell>
                        {format(booking.bookingDate as Date, 'PPP')}
                      </TableCell>
                      <TableCell>
                        <Badge
                          className={cn({
                            'bg-green-600/80 text-white':
                              booking.status === 'Confirmed',
                            'bg-yellow-500/80 text-white':
                              booking.status === 'Pending',
                            'bg-red-600/80 text-white':
                              booking.status === 'Cancelled',
                          })}
                          variant="secondary"
                        >
                          {booking.status}
                        </Badge>
                      </TableCell>
                    </TableRow>
                  ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
