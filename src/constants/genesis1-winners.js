// Genesis 1.0 winners, grouped by track
// Each track card is a full poster image; on hover its artwork cut-out grows out of the card
// cutout_box is where the cut-out sits on the card image, in % of the card (cut-outs are 1:1 crops of the card)
// plate is the same card with the artwork painted out, shown under the grown cut-out on hover
// Each winning team has one team photo in /images/genesis1_winners/
// PHOTO_FOCUS keeps the top of each photo in view: faces sit about 17-30% down, so a centred crop on wide screens cut off heads

const PHOTO_FOCUS = "center 20%";

const genesis1_tracks = [
  {
    slug: "ai",
    name: "Artificial Intelligence",
    number: "01",
    color: "#fb923c",
    card: "/images/genesis1_tracks/track_01.png",
    cutout: "/images/genesis1_tracks/track_01_increase.png",
    plate: "/images/genesis1_tracks/track_01_plate.webp",
    cutout_box: { left: 25.69, top: 20.81, width: 50.8, height: 44.31 },
    winners: [
      {
        place: "Winner",
        team: "Debt First Search",
        members: ["Diksha Bagwe", "Preetika Khilnaney", "Sambhavi Patil", "Supriya Nayak"],
        photo: "/images/genesis1_winners/AI_1st_DebtFirstSearch.webp",
        focus: PHOTO_FOCUS,
      },
      {
        place: "First Runner-Up",
        team: "Gryffin Coders",
        members: ["Arjun Prabhu", "Om Satam", "Soham Thakur", "Yogita Patil"],
        photo: "/images/genesis1_winners/AI_2nd_GryffinCoders.webp",
        focus: PHOTO_FOCUS,
      },
      {
        place: "Second Runner-Up",
        team: "Smurfs",
        members: ["Siddharth Gupta", "Isha Sonawane", "Khushi Singh", "Afnan Kazi"],
        photo: "/images/genesis1_winners/AI_3rd_Smurfs.webp",
        focus: PHOTO_FOCUS,
      },
    ],
  },
  {
    slug: "sustainability",
    name: "Sustainability",
    number: "02",
    color: "#5eead4",
    card: "/images/genesis1_tracks/track_02.png",
    cutout: "/images/genesis1_tracks/track_02_increase.png",
    plate: "/images/genesis1_tracks/track_02_plate.webp",
    cutout_box: { left: 17.32, top: 15.33, width: 67.47, height: 49.79 },
    winners: [
      {
        place: "Winner",
        team: "Byte Blazers",
        members: ["Prajwal Kulkarni", "Harsh Dhebe", "Prathamesh Joshi"],
        photo: "/images/genesis1_winners/SS_1st_ByteBlazers.webp",
        focus: PHOTO_FOCUS,
      },
      {
        place: "First Runner-Up",
        team: "Dev Dominators",
        members: ["Niraj Chaudhari", "Shubham Mishra", "Tanmay Jadhav", "Kalpesh Naik"],
        photo: "/images/genesis1_winners/SS_2nd_DevDominators.webp",
        focus: PHOTO_FOCUS,
      },
      {
        place: "Second Runner-Up",
        team: "Javings",
        members: ["Veda Patki", "Isha Palkar", "Akul Patre", "Soham Patil"],
        photo: "/images/genesis1_winners/SS_3rd_Javings.webp",
        focus: PHOTO_FOCUS,
      },
    ],
  },
  {
    slug: "cyreneai",
    name: "CyreneAI",
    number: "03",
    color: "#a78bfa",
    card: "/images/genesis1_tracks/track_03.png",
    cutout: "/images/genesis1_tracks/track_03_increase.png",
    plate: "/images/genesis1_tracks/track_03_plate.webp",
    cutout_box: { left: 17.54, top: 19.81, width: 66.81, height: 45.31 },
    winners: [
      {
        place: "Winner",
        team: "Attack On Syntax",
        members: ["Shubham Jha", "Shivpratik Hande", "Chinmay Chaudhari", "Brijesh Sharma"],
        photo: "/images/genesis1_winners/CY_AttackonSyntax.webp",
        focus: PHOTO_FOCUS,
      },
      {
        place: "Winner",
        team: "Marlbros",
        members: ["Sushant Tulasi", "Rushabh Jain", "Dhairyash Jain", "Sujal Tekwani"],
        photo: "/images/genesis1_winners/CY_Marlbros.webp",
        focus: PHOTO_FOCUS,
      },
      {
        place: "Winner",
        team: "Bot Army",
        members: ["Manish Raje", "Amogh More", "Jaee Sakharkar", "Shreshtha Kadam"],
        photo: "/images/genesis1_winners/CY_BotArmy.webp",
        focus: PHOTO_FOCUS,
      },
      {
        place: "Winner",
        team: "ABCC",
        members: ["Komal Singh", "Aditya Gupta", "Aaryan Kalbhor", "Vedang Wajge"],
        photo: "/images/genesis1_winners/CY_ABCC.webp",
        focus: PHOTO_FOCUS,
      },
    ],
  },
];

export default genesis1_tracks;
