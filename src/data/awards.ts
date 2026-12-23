export interface AwardBranch {
  branch: string
  badges: string[]
  ribbons: string[]
}

export const awards: AwardBranch[] = [
  {
    branch: 'USAR',
    badges: [
      'Special Operations Diver',
      '1ID, SOAR, JFK, ASF CSIB',
      'Basic Military Freefall Badge',
      'Army Pathfinder Badge',
      'Ranger Tab',
      'Master Parachutist Badge',
      'Expert Marksman Qualification Badge',
      '3 Overseas Bars',
      'Army Air Assault Badge',
      'Basic Parachutist Badge',
      'Combat Action Badge',
      'Combat Infantryman Badge ×2',
      'Joint Chiefs of Staff Identification Badge',
      'Headquarters Identification Badge',
      'Gold Aiguillette',
    ],
    ribbons: [
      'Antarctica Service',
      'National Defense Service',
      'Global War on Terrorism',
      'NCO Professional Development',
      'Army Service',
    ],
  },
  {
    branch: 'USAF',
    badges: [
      'Pilot Badge',
      'Aircrew Badge (Officer)',
    ],
    ribbons: [
      'Defense Distinguished Service Medal ×2',
      'Silver Star',
      'Legion of Merit ×2',
      "Airman's Medal",
      'Purple Heart',
      'Defense Meritorious Service Medal',
      'Joint Service Commendation Medal',
      'Air and Space Commendation Medal',
      'Joint Service Achievement Medal',
      'Combat Action Medal ×2',
      'Air Force Good Conduct Medal ×2',
      'Outstanding Airman of the Month Ribbon',
      'Armed Forces Expeditionary Medal ×6',
      'Afghanistan Campaign Medal ×2',
      'Global War on Terrorism Expeditionary Medal ×3',
      'Armed Forces Service Medal',
      'Military Outstanding Volunteer Service Medal',
      'Air and Space Overseas Service Ribbon ×4',
      'Air and Space Longevity Service Award ×4',
    ],
  },
]
