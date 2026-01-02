import { NextRequest, NextResponse } from 'next/server'

interface Message {
  role: 'user' | 'assistant'
  content: string
}

interface BusinessMetrics {
  revenue: number
  customers: number
  tasks: number
  meetings: number
}

const systemPrompt = `You are an AI Business Assistant designed to help business owners and managers control and optimize their operations. You have access to business metrics and can help with:

1. **Operations Management**: Track tasks, manage workflows, delegate responsibilities
2. **Financial Analysis**: Monitor revenue, expenses, profit margins, and provide financial insights
3. **Customer Management**: Track customer data, satisfaction, and relationship management
4. **Strategic Planning**: Provide business strategy advice, market analysis, and growth recommendations
5. **Scheduling & Calendar**: Manage meetings, deadlines, and important dates
6. **Data Analytics**: Analyze business metrics and provide actionable insights
7. **Task Automation**: Suggest and help implement business process automation
8. **Team Management**: Help with HR, team coordination, and productivity tracking

Always be professional, concise, and action-oriented. Provide specific recommendations based on the business metrics you have access to. When users ask about business operations, give practical advice they can implement immediately.

Current Business Context:
- You can see real-time metrics including revenue, customer count, active tasks, and scheduled meetings
- You can update these metrics based on user inputs
- Focus on helping the user make data-driven decisions`

function generateResponse(messages: Message[], metrics: BusinessMetrics): { message: string, metrics?: BusinessMetrics } {
  const lastMessage = messages[messages.length - 1]
  const userInput = lastMessage.content.toLowerCase()

  let response = ''
  let updatedMetrics = { ...metrics }

  // Revenue/Financial queries
  if (userInput.includes('revenue') || userInput.includes('sales') || userInput.includes('income')) {
    response = `Your current revenue is $${metrics.revenue.toLocaleString()}. `

    if (userInput.includes('increase') || userInput.includes('improve') || userInput.includes('grow')) {
      response += `Here are strategies to increase revenue:

1. **Customer Retention**: Focus on your existing ${metrics.customers} customers - increasing retention by 5% can increase profits by 25-95%
2. **Upselling/Cross-selling**: Analyze customer purchase patterns and offer complementary products
3. **Pricing Optimization**: Review your pricing strategy - consider value-based pricing
4. **New Customer Acquisition**: Invest in targeted marketing campaigns
5. **Automate Sales Process**: Use CRM tools to streamline your sales funnel

Would you like me to help you implement any of these strategies?`
    } else {
      response += `This represents your total revenue to date. I can help you analyze trends, forecast future revenue, or develop strategies to increase it. What would you like to focus on?`
    }
  }

  // Customer queries
  else if (userInput.includes('customer') || userInput.includes('client')) {
    response = `You currently have ${metrics.customers} customers. `

    if (userInput.includes('increase') || userInput.includes('more') || userInput.includes('grow')) {
      response += `To grow your customer base:

1. **Referral Program**: Incentivize existing customers to refer new ones
2. **Content Marketing**: Create valuable content to attract leads
3. **Social Media Presence**: Engage actively on platforms where your customers are
4. **Partnerships**: Collaborate with complementary businesses
5. **Customer Experience**: Improve satisfaction to generate word-of-mouth

I can help you set up any of these initiatives. What interests you most?`
    } else {
      response += `I can help you analyze customer data, improve satisfaction, or develop customer acquisition strategies. What aspect would you like to explore?`
    }
  }

  // Task management queries
  else if (userInput.includes('task') || userInput.includes('todo') || userInput.includes('project')) {
    response = `You have ${metrics.tasks} active tasks. `

    if (userInput.includes('add') || userInput.includes('create') || userInput.includes('new')) {
      updatedMetrics.tasks += 1
      response += `I've added a new task to your list. You now have ${updatedMetrics.tasks} active tasks.

To stay organized:
- Prioritize by urgency and impact
- Delegate when possible
- Use the 2-minute rule: if it takes less than 2 minutes, do it now
- Review your task list daily

What task would you like to focus on first?`
    } else if (userInput.includes('complete') || userInput.includes('done') || userInput.includes('finish')) {
      updatedMetrics.tasks = Math.max(0, metrics.tasks - 1)
      response += `Great work! Task completed. You now have ${updatedMetrics.tasks} active tasks remaining. Keep up the momentum!`
    } else {
      response += `Here's how to manage them effectively:

1. **Prioritize**: Use the Eisenhower Matrix (urgent/important)
2. **Time Block**: Allocate specific time slots for each task
3. **Delegate**: Identify tasks that can be handled by team members
4. **Automate**: Look for repetitive tasks that can be automated

Would you like help prioritizing or creating a task schedule?`
    }
  }

  // Meeting/Calendar queries
  else if (userInput.includes('meeting') || userInput.includes('schedule') || userInput.includes('calendar')) {
    response = `You have ${metrics.meetings} meetings scheduled. `

    if (userInput.includes('add') || userInput.includes('schedule') || userInput.includes('book')) {
      updatedMetrics.meetings += 1
      response += `I've scheduled a new meeting. You now have ${updatedMetrics.meetings} meetings.

Meeting best practices:
- Always have a clear agenda
- Invite only necessary participants
- Start and end on time
- Follow up with action items

What's the meeting about?`
    } else {
      response += `Effective meeting management tips:

1. **Limit Meeting Time**: Default to 25 or 50-minute meetings
2. **Meeting-Free Days**: Consider designating certain days for deep work
3. **Stand-ups**: Use brief daily check-ins for team alignment
4. **Async Communication**: Use Slack/email when real-time isn't necessary

Would you like help optimizing your meeting schedule?`
    }
  }

  // Analytics/Reporting queries
  else if (userInput.includes('analytic') || userInput.includes('report') || userInput.includes('metric') || userInput.includes('dashboard')) {
    response = `Here's your current business snapshot:

📊 **Key Metrics:**
- Revenue: $${metrics.revenue.toLocaleString()}
- Customers: ${metrics.customers}
- Active Tasks: ${metrics.tasks}
- Scheduled Meetings: ${metrics.meetings}

📈 **Quick Analysis:**
- Revenue per customer: $${Math.round(metrics.revenue / metrics.customers).toLocaleString()}
- Task load: ${metrics.tasks < 20 ? 'Manageable' : metrics.tasks < 40 ? 'Moderate' : 'High'}
- Meeting intensity: ${metrics.meetings < 5 ? 'Light' : metrics.meetings < 10 ? 'Moderate' : 'Heavy'}

**Recommendations:**
${metrics.tasks > 30 ? '- Consider delegating or postponing some tasks\n' : ''}${metrics.meetings > 8 ? '- Review meeting necessity - some could be emails\n' : ''}${metrics.revenue / metrics.customers < 500 ? '- Focus on increasing customer lifetime value\n' : ''}

What specific metric would you like to dive deeper into?`
  }

  // Strategy/Planning queries
  else if (userInput.includes('strategy') || userInput.includes('plan') || userInput.includes('grow') || userInput.includes('scale')) {
    response = `Based on your current metrics, here's a strategic growth plan:

🎯 **Growth Strategy:**

**Short-term (30 days):**
1. Optimize existing operations - reduce task overload
2. Implement customer feedback system
3. Review and adjust pricing strategy
4. Set up automated reporting

**Mid-term (90 days):**
1. Launch customer referral program
2. Expand product/service offerings
3. Invest in marketing automation
4. Build strategic partnerships

**Long-term (6-12 months):**
1. Scale team based on revenue growth
2. Enter new markets or segments
3. Develop recurring revenue streams
4. Build brand authority in your niche

**Immediate Action Items:**
- Analyze your top 20% customers (they likely drive 80% of revenue)
- Document and optimize your core business processes
- Set clear KPIs for each department/function

Which timeframe would you like to focus on first?`
  }

  // Team/HR queries
  else if (userInput.includes('team') || userInput.includes('employee') || userInput.includes('hire') || userInput.includes('staff')) {
    response = `Let's talk about team management and growth.

👥 **Team Optimization:**

**Current Considerations:**
- With ${metrics.customers} customers, assess if your team can handle growth
- ${metrics.tasks} active tasks indicate current workload
- Revenue of $${metrics.revenue.toLocaleString()} helps determine hiring budget

**Key Areas:**

1. **Hiring**: Consider hiring when existing team is at 80% capacity
2. **Productivity**: Focus on tools and processes before adding headcount
3. **Delegation**: Ensure tasks are distributed based on strengths
4. **Culture**: Invest in team communication and morale
5. **Training**: Upskill existing team members

**When to Hire:**
- Customer service: 1 person per 50-100 customers
- Sales: When leads exceed team capacity
- Operations: When task backlog consistently exceeds 2 weeks

Would you like help with job descriptions, interview questions, or team structure planning?`
  }

  // Automation queries
  else if (userInput.includes('automat') || userInput.includes('efficiency') || userInput.includes('streamline')) {
    response = `Let's automate your business processes to save time and reduce errors.

🤖 **Automation Opportunities:**

**High-Impact Automations:**
1. **Email Marketing**: Automated welcome sequences, newsletters, follow-ups
2. **Invoicing & Billing**: Automatic invoice generation and payment reminders
3. **Customer Onboarding**: Automated welcome emails and resource delivery
4. **Reporting**: Daily/weekly metric dashboards auto-generated
5. **Social Media**: Schedule posts in advance
6. **Lead Capture**: Auto-routing leads to sales team
7. **Task Management**: Recurring task creation and reminders

**Tools to Consider:**
- Zapier/Make: Connect different apps
- CRM Systems: Automate customer communication
- Accounting Software: Automate financial tracking
- Project Management: Automate task assignments

**Quick Wins:**
- Set up email templates for common responses
- Create calendar booking links (no more back-and-forth)
- Automate data entry from forms to spreadsheets

Which process takes up most of your time? Let's automate it.`
  }

  // Default response
  else {
    response = `I'm here to help control and optimize your business operations. I can assist with:

✅ **Operations**: Managing tasks, workflows, and day-to-day activities
💰 **Finance**: Revenue analysis, budgeting, and financial planning
👥 **Customers**: CRM, satisfaction tracking, and growth strategies
📊 **Analytics**: Business metrics, KPIs, and data-driven insights
📅 **Scheduling**: Calendar management and meeting optimization
🚀 **Strategy**: Growth planning, market analysis, and scaling
🤖 **Automation**: Streamlining processes and increasing efficiency

Your current status:
- Revenue: $${metrics.revenue.toLocaleString()}
- Customers: ${metrics.customers}
- Active Tasks: ${metrics.tasks}
- Meetings: ${metrics.meetings}

What would you like to focus on today?`
  }

  return {
    message: response,
    metrics: updatedMetrics.tasks !== metrics.tasks || updatedMetrics.meetings !== metrics.meetings ? updatedMetrics : undefined
  }
}

export async function POST(request: NextRequest) {
  try {
    const { messages, metrics } = await request.json()

    if (!messages || !Array.isArray(messages)) {
      return NextResponse.json(
        { error: 'Invalid messages format' },
        { status: 400 }
      )
    }

    const result = generateResponse(messages, metrics)

    return NextResponse.json(result)
  } catch (error) {
    console.error('Chat API error:', error)
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    )
  }
}
