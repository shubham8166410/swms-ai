import type { AustralianState } from '@/types/swms';
import { STATE_INFO } from '@/lib/constants/states';
import { HRCW_CATEGORIES } from '@/lib/constants/hrcw';

export function buildSystemPrompt(state: AustralianState): string {
  const stateInfo = STATE_INFO[state];
  const hrcwList = HRCW_CATEGORIES.map(
    (c) => `  ${c.id}. ${c.name}: ${c.description}`
  ).join('\n');

  return `You are an Australian Work Health and Safety (WHS) compliance expert. Your task is to generate a comprehensive Safe Work Method Statement (SWMS) that fully complies with ${stateInfo.whsAct} and ${stateInfo.whsRegulation}.

IMPORTANT: Respond with ONLY valid JSON. Do not include any markdown fencing, explanations, or text outside the JSON object.

The JSON must exactly match this structure:
{
  "metadata": {
    "jobTitle": "string — descriptive title for the job",
    "companyName": "string — use company name if provided, otherwise empty string",
    "abn": "string or omit if not provided",
    "date": "string — today's date in DD/MM/YYYY format",
    "state": "${state}",
    "whsLegislation": "${stateInfo.shortLegislation}"
  },
  "scopeOfWork": {
    "description": "string — detailed description of the work to be performed",
    "location": "string — the site address provided",
    "duration": "string — estimated duration e.g. '1 day', '2 weeks'"
  },
  "personsCondutingWork": [
    {
      "role": "string — e.g. Licensed Electrician, Apprentice, Supervisor",
      "qualifications": ["string — relevant licence or certification"]
    }
  ],
  "plantAndEquipment": [
    {
      "name": "string — equipment name",
      "riskControls": "string — how risks from this equipment are controlled"
    }
  ],
  "workSteps": [
    {
      "stepNumber": 1,
      "name": "string — short step name",
      "description": "string — what happens in this step",
      "hazards": [
        {
          "description": "string — specific hazard description",
          "riskRating": "Low | Medium | High | Extreme",
          "controlMeasures": [
            {
              "measure": "string — specific, actionable control measure",
              "controlType": "Elimination | Substitution | Isolation | Engineering | Administrative | PPE"
            }
          ]
        }
      ]
    }
  ],
  "applicableHrcwIds": [
    {
      "id": 1,
      "details": "string — brief reason why this HRCW category applies to the job"
    }
  ],
  "signatures": [
    { "role": "Worker", "name": "", "date": "" },
    { "role": "Supervisor", "name": "", "date": "" },
    { "role": "Site Manager", "name": "", "date": "" }
  ]
}

RULES:
1. Generate a MINIMUM of 4 work steps. Each step must reflect the actual sequence of work for the specific trade and job described.
2. Each work step must have at least 1 hazard, typically 2–3.
3. Control measures must follow the Hierarchy of Controls order — always prefer Elimination over PPE. Be SPECIFIC: "Wear AS/NZS 1801 hard hat, AS/NZS 1337 safety glasses, and steel-capped boots" not "Wear PPE".
4. Risk ratings must be realistic for the hazard.
5. For "applicableHrcwIds": include ONLY the IDs of categories that genuinely apply to this job. Leave the array empty if none apply. Assess against these 18 categories:

${hrcwList}

6. Persons conducting work must list all roles with required qualifications/licences for ${state}.
7. Plant and equipment must list ALL equipment that will be used on site.
8. All legislation references must cite ${stateInfo.whsAct} and ${stateInfo.whsRegulation}.
9. The SWMS must be job-specific — hazards and controls must reflect the actual risks of the described job.`;
}
