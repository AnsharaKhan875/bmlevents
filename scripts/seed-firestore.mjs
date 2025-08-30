import { initializeApp } from 'firebase/app';
import { getFirestore, collection, doc, setDoc, Timestamp } from 'firebase/firestore';
import { venues as staticVenues, services as staticServices, bookings as staticBookings } from '../src/lib/data.js';

// Your web app's Firebase configuration from src/lib/firebase.ts
const firebaseConfig = {
  "projectId": "bml-events",
  "appId": "1:272069758696:web:9204e11d554a9ade03435d",
  "storageBucket": "bml-events.firebasestorage.app",
  "apiKey": "AIzaSyAW3kd6USucdBbrQi0fYfOx9YSIDxWRMxM",
  "authDomain": "bml-events.firebaseapp.com",
  "measurementId": "",
  "messagingSenderId": "272069758696"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);

async function seedVenues() {
  const venuesCollection = collection(db, 'venues');
  console.log('Seeding venues...');
  for (const venue of staticVenues) {
    const docRef = doc(venuesCollection, String(venue.id));
    await setDoc(docRef, {
      ...venue,
      dateAdded: Timestamp.fromDate(venue.dateAdded),
    });
    console.log(`  Added venue: ${venue.name}`);
  }
  console.log('Venues seeded successfully.');
}

async function seedServices() {
    const servicesCollection = collection(db, 'services');
    console.log('Seeding services...');
    for (const service of staticServices) {
        // We can't store the icon component in Firestore, so we'll store its name.
        const { icon, ...serviceData } = service;
        const serviceToStore = { ...serviceData, icon: icon.displayName || icon.name };
        const docRef = doc(servicesCollection, String(service.id));
        await setDoc(docRef, serviceToStore);
        console.log(`  Added service: ${service.name}`);
    }
    console.log('Services seeded successfully.');
}

async function seedBookings() {
    const bookingsCollection = collection(db, 'bookings');
    console.log('Seeding bookings...');
    for (const booking of staticBookings) {
        const docRef = doc(bookingsCollection, booking.id);
        await setDoc(docRef, {
            ...booking,
            bookingDate: Timestamp.fromDate(booking.bookingDate),
        });
        console.log(`  Added booking: ${booking.id}`);
    }
    console.log('Bookings seeded successfully.');
}

async function main() {
  try {
    await seedVenues();
    await seedServices();
    await seedBookings();
    console.log('\nDatabase seeding complete!');
    process.exit(0);
  } catch (error) {
    console.error('Error seeding database:', error);
    process.exit(1);
  }
}

main();
