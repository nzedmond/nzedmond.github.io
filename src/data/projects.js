// Add a project by adding an object to this list. Cards are numbered automatically.
//
//   name        (required) card title
//   description (required) short paragraph
//   tags        list of strings shown as chips
//   status      'done' (default) or 'upcoming' (dimmed, not clickable)
//   link        optional URL; makes the whole card clickable

export const projects = [
  {
    name: 'Networked-Camera Sync',
    description:
      'A system that uses buffering and frame alignment algorithms to synchronize video feeds from multiple cameras over a network. Tackles timing drift and packet-level coordination.',
    tags: ['Python', 'Networking', 'Buffering', 'Frame Alignment'],
  },
  {
    name: 'Crossing Kabgayi',
    description:
      'A 2D platformer game developed using Raylib and Python. The game is based on the testimony of a young girl called Odile Uwilingiyimana, who has to escape killers during the 1994 genocide against the Tutsi in Rwanda.',
    tags: ['Raylib', 'Python', 'History', 'Liberal arts', 'Educational'],
  },
  {
    name: 'Lumen Trail',
    description:
      'A fast-paced arcade runner built with Python and Raylib. You guide a glowing snake through increasingly dangerous cave corridors, collecting gems, coins, and stars while avoiding walls, obstacles, and your own trail.',
    tags: ['Raylib', 'Python', 'Arcade', 'Neon', 'Retro', 'Geometric', '2D', 'Entertainment'],
  },
  {
    name: 'Errors & Hallucinations in Neural Networks',
    description: 'Coming Soon',
    tags: ['Python', 'Machine Learning', 'Numerical Analysis', 'LLMs'],
    status: 'upcoming',
  },
  {
    name: 'Fractal Arts & Filmmaking',
    description: 'Working on ITTTTTTT',
    tags: ['Julia Sets', 'Python', 'Mandelbrot Sets', 'Complex Numbers', 'Mathematical Art', 'Numerical Computation'],
    status: 'upcoming',
  },
  {
    name: 'Collab Commons',
    description: 'Working on ITTTTTTT',
    tags: ['CSS', 'JS', 'Python', 'React', '---', '....'],
    status: 'upcoming',
  },
];
