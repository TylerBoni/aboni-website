export const services = [
  {
    slug: 'cad-automation',
    title: 'CAD automation',
    summary:
      'Custom add-ins and configurators for Autodesk Inventor and SOLIDWORKS.',
    headline: 'Turn an order into a drawing package.',
    intro:
      'We build custom tools for manufacturers who design variations of the same product. Your engineers define the rules once, then review the exceptions on each order.',
    example:
      'A conveyor builder receives a new width, length, and load rating. A configurator selects the right frame, sets roller spacing, and flags any combination outside the catalog.',
    stages: [
      [
        'Capture your design rules',
        'We start with a completed order, the model, and the drawings that shipped. Together we identify the dimensions, dependencies, and exceptions that drive each variation.',
      ],
      [
        'Build inside your CAD system',
        'An Inventor or SOLIDWORKS add-in can read order data, size parts, suppress optional features, and update drawing views using your templates.',
      ],
      [
        'Connect engineering to production',
        'Generate PDFs, DXFs, and a bill of materials for review. We can map approved part numbers and quantities to the fields your ERP system expects.',
      ],
    ],
    action: 'Discuss CAD automation',
    question: 'Which drawing or assembly does your team rebuild most often?',
  },
  {
    slug: 'solidcraft',
    title: 'SolidCraft',
    summary:
      'A lower-cost CAD alternative for teams building configurable products.',
    headline: 'Choose where you need a full CAD seat.',
    intro:
      'SolidCraft is a parametric 3D CAD alternative to Autodesk Inventor and SOLIDWORKS. We help you evaluate where it can cut licensing costs and build the models and tools to make the switch practical.',
    example:
      'A sales engineer needs a new mounting plate for a quote. A SolidCraft model exposes width, hole spacing, and thickness so the engineer can produce a variant while the design team keeps its existing CAD setup.',
    stages: [
      [
        'Test a representative part',
        'Bring a typical model and the files your customer or machine shop needs. We rebuild a sample in SolidCraft and compare dimensions, editability, and output requirements.',
      ],
      [
        'Compare the total cost',
        'We weigh license costs against model conversion, training, and support. If customers require native Inventor or SOLIDWORKS files, we identify which seats to keep.',
      ],
      [
        'Automate repeat work',
        'We set up named dimensions, constraints, and repeatable checks. An optional MCP integration lets an AI assistant change approved parameters and report the resulting dimensions.',
      ],
    ],
    action: 'Evaluate SolidCraft',
    question:
      'What would you like to model in SolidCraft, and which file formats do you need?',
  },
  {
    slug: 'ai-mcp',
    title: 'AI & MCP integrations',
    summary:
      'Connect AI assistants to your CAD models, design rules, and business systems.',
    headline: 'Give your AI assistant CAD tools.',
    intro:
      'We build custom Model Context Protocol (MCP) servers that let AI assistants inspect models, run approved CAD commands, and check the results against your engineering rules.',
    example:
      '“Make the plate 20 mm wider and check the edge clearance.” An assistant reads the current dimensions, changes the width in a working copy, and returns the measured clearance for an engineer to review.',
    stages: [
      [
        'Start with a read-only task',
        'Choose what the assistant can inspect. For example, it could compare the part numbers in an order with a CAD assembly and flag missing components.',
      ],
      [
        'Define exactly what can change',
        'We expose specific commands through MCP, with limits on parameters and permissions. A SolidCraft model might allow width changes while keeping the mounting pattern fixed.',
      ],
      [
        'Check the model before release',
        'Have the CAD system measure the result. Show the changed dimensions, any failed rules, and the proposed output to the engineer who approves the release.',
      ],
    ],
    action: 'Plan an AI integration',
    question:
      'What should your AI assistant be able to read, change, or check?',
  },
]
