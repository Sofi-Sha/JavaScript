switch ('') {
    case 'Monday':
        console.log('09:00 - 10:30: Review metrics, read emails, and prioritize weekly goals.');
        console.log('10:30 - 12:30: Strategic planning / deep-focus work.');
        console.log('13:30 - 15:30: Team sync-up meetings.');
        console.log('15:30 - 17:30: Project execution and administrative wrap-up.');
        break;
    case 'Tuesday':
        console.log('09:00 - 12:30: Deep-dive into technical tasks, writing, or data analysis.');
        console.log('12:30 - 13:30: Lunch break.');
        console.log('13:30 - 15:30: Phone calls, client check-ins, or correspondence.');
        console.log('15:30 - 17:30: Organizing files and scheduling meetings for the rest of the week.');
        break;
    case 'Wednesday':
        console.log('09:00 - 12:30: Dedicated "no-meeting" block for uninterrupted progress on primary deliverables.');
        console.log('12:30 - 13:30: Lunch break.');
        console.log('13:30 - 17:30: Finalizing ongoing projects and addressing pending approvals.');
        break;
    case 'Thursday':
        console.log('09:00 - 12:30: Cross-departmental collaboration or external stakeholder meetings.');
        console.log('12:30 - 13:30: Lunch break.');
        console.log('13:30 - 17:30: Brainstorming sessions, client presentations, or team training.');
        break;
    case 'Friday':
        console.log('09:00 - 12:00: Completing weekly deliverables and action items.');
        console.log('12:00 - 13:00: Lunch break.');
        console.log('13:00 - 15:00: Weekly review (what went well, what to improve).');
        console.log('15:00 - 17:00: Inbox zero, workspace organization, and outlining next weeks objectives');
        break;
    default:
        console.log('error');

}

