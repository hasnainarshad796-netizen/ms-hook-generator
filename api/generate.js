export default function handler(req, res) {
  const { text } = req.body;

  const hooks = [
    "Hidden Truth Revealed",
    "The Secret They Buried",
    "Worse Than You Think",
    "The Dark Side Exposed",
    "You Will Not Believe This",
    "A Truth Nobody Knew",
    "The Story They Hid",
    "What Happened Was Brutal",
    "Reality Was Far Worse",
    "Nobody Told You This",
    "Truth Buried For Years",
    "What They Never Said",
    "The Truth Hits Hard",
    "What Really Happened Here",
    "This Will Shock You",
    "Dark Past Comes Alive",
    "Pain They Never Shared",
    "The Part They Erased",
    "Truth They Tried Hiding",
    "You Wont Expect This"
  ];

  res.status(200).json({ hooks });
}
