import { prisma } from '../src/config/prisma.js';

async function main() {
  console.log('--- 🚀 Initialisation du Seeding ---');

  // 1. Nettoyage de la base de données
  console.log('Suppression des anciens enregistrements...');
  await prisma.ticket.deleteMany({});

  // 2. Définition des données
  const tickets = [
    {
      nom: "Gala de Piano : Nocturnes",
      lieu: "Opéra Garnier, Paris",
      date: new Date("2026-04-15T20:00:00Z"),
      prixUnitaire: 8500,
      quantite: 50,
      image: "https://images.unsplash.com/photo-1520527057852-44c0e5f439b1?w=800",
      categorie: "Musique Classique"
    },
    {
      nom: "Conférence Tech : Future AI",
      lieu: "Station F, Paris",
      date: new Date("2026-05-10T09:00:00Z"),
      prixUnitaire: 12000,
      quantite: 200,
      image: "https://images.unsplash.com/photo-1505373633560-fa2a24a7d432?w=800",
      categorie: "Conférence"
    },
    {
      nom: "Exposition : Renaissance Digitale",
      lieu: "Musée d'Art Moderne",
      date: new Date("2026-03-22T14:30:00Z"),
      prixUnitaire: 18,
      quantite: 10000,
      image: "https://images.unsplash.com/photo-1554188248-986adbb73be4?w=800",
      categorie: "Exposition"
    },
    {
      nom: "Festival Open Air : Summer Wave",
      lieu: "Plage du Prado, Marseille",
      date: new Date("2026-07-05T18:00:00Z"),
      prixUnitaire: 45,
      quantite: 5000,
      image: "https://images.unsplash.com/photo-1533174072545-7a4b6ad7a6c3?w=800",
      categorie: "Concert"
    },
    {
      nom: "Atelier Gastronomie Moléculaire",
      lieu: "Atelier des Chefs, Lyon",
      date: new Date("2026-04-02T11:00:00Z"),
      prixUnitaire: 75,
      quantite: 15000,
      image: "https://images.unsplash.com/photo-1556910103-1c02745aae4d?w=800",
      categorie: "Atelier"
    },
    {
      nom: "Masterclass : Photographie Urbaine",
      lieu: "Rues de Bordeaux",
      date: new Date("2026-06-12T10:00:00Z"),
      prixUnitaire: 55,
      quantite: 12000,
      image: "https://images.unsplash.com/photo-1493863641943-9b68992a8d07?w=800",
      categorie: "Workshop"
    }
  ];

  // 3. Insertion dans MongoDB
  console.log(`Insertion de ${tickets.length} tickets dans la base...`);

  for (const ticket of tickets) {
    await prisma.ticket.create({
      data: ticket
    });
  }

  console.log('--- ✅ Seeding terminé avec succès ! ---');
}

main()
  .catch((e) => {
    console.error('❌ Erreur lors du seeding :', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
