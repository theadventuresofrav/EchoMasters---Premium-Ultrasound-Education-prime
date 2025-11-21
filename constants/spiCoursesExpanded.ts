
import { SPICourse } from '../types';

export const spiCoursesExpanded: { courses: SPICourse[] } = {
  courses: [
    {
      id: 'spi-main',
      title: 'Sonography Principles & Instrumentation',
      description: 'A comprehensive review of the core physics principles and instrumentation concepts required for the SPI board exam.',
      modules: [
        {
          id: '1',
          title: 'Fundamental Principles',
          description: 'Understanding the nature of sound and its interaction with tissue.',
          learningObjectives: [
            'Define sound and its characteristics.',
            'Explain acoustic variables and parameters.',
            'Describe how sound interacts with different media.'
          ],
          topics: [
            {
              id: '1-1',
              title: 'Introduction to Waves: Types and Properties',
              content: `Welcome to your first step in understanding ultrasound physics! Today, we'll demystify waves, specifically focusing on the types and fundamental properties that govern how sound travels.

What is a Wave?

At its core, a wave is a mechanism for transferring energy from one location to another without transferring matter. Imagine dropping a pebble into a pond; the ripples spread out, carrying energy, but the water itself doesn't move with the ripple across the pond – it just moves up and down.

Types of Waves

Waves can be categorized based on how the particles of the medium move relative to the direction of wave propagation.

1. Transverse Waves

In transverse waves, the particles of the medium move perpendicular (at right angles) to the direction the wave is traveling.
Examples: Waves on a string, light waves (electromagnetic waves).

2. Longitudinal Waves (The Star of Ultrasound!)

In longitudinal waves, the particles of the medium move parallel (in the same direction) to the direction the wave is traveling.
This creates alternating regions of compression (where particles are squished together, increasing pressure and density) and rarefaction (where particles are spread apart, decreasing pressure and density).
Examples: Sound waves, including the ultrasound waves we use in medical imaging.

Key Wave Properties

Understanding these properties is crucial for grasping how ultrasound images are formed.

1. Wavelength (λ)

Definition: The physical distance or length of one complete cycle of a wave.
Unit: Millimeters (mm), centimeters (cm), meters (m).
Think of it: The distance from one compression to the next compression, or one rarefaction to the next rarefaction.

2. Amplitude

Definition: The maximum displacement or variation from the equilibrium (resting) value. It represents the "strength" or "magnitude" of the wave.
Unit: Depends on the wave type (e.g., for sound, it could be pressure variations in Pascals, or particle displacement in mm).
Think of it: How "tall" a wave is, or how much pressure changes from the average.

3. Period (T)

Definition: The time it takes for one complete cycle of a wave to occur.
Unit: Seconds (s), milliseconds (ms), microseconds (µs).
Relationship: Period and frequency are inversely related.

4. Frequency (f)

Definition: The number of complete cycles that occur in one second.
Unit: Hertz (Hz). 1 Hz = 1 cycle per second. In ultrasound, we typically use kilohertz (kHz) or megahertz (MHz).
Relationship: Frequency and period are inversely related: f = 1/T or T = 1/f.
Importance: Frequency is determined by the sound source (the ultrasound transducer) and cannot be changed once the wave is in the medium.

5. Propagation Speed (c)

Definition: The speed at which the wave travels through a medium.
Unit: Meters per second (m/s), millimeters per microsecond (mm/µs).
Key Concept: Propagation speed is determined only by the medium through which the wave is traveling, not by the wave's frequency or amplitude.
Stiffness (Elasticity): Stiffer media transmit sound faster.
Density: Denser media transmit sound slower (though stiffness usually dominates).
Example Speeds: Air (330 m/s), Water (1540 m/s), Soft Tissue (~1540 m/s), Bone (3000-4000 m/s).

The Fundamental Wave Equation

There's a critical relationship between propagation speed, frequency, and wavelength:

c = f * λ

(Propagation Speed = Frequency × Wavelength)

Since the propagation speed (c) is constant in a given medium, this equation tells us that frequency (f) and wavelength (λ) are inversely related. If one increases, the other must decrease to keep c the same. This is a very important concept for ultrasound imaging!
Keep up the great work! Understanding these basics will build a strong foundation for more advanced topics.

Interactive Simulation

Imagine you are performing an ultrasound exam. You're using a transducer that emits an ultrasound wave with a frequency of 5 MHz into soft tissue. In soft tissue, the average propagation speed of ultrasound is approximately 1540 m/s.
Suddenly, you switch to a different transducer that emits an ultrasound wave with a frequency of 10 MHz into the same soft tissue.
Question: What happens to the wavelength (λ) of the ultrasound wave, and what happens to its propagation speed (c)?
Let's break down this scenario using the fundamental wave principles we just discussed.
1. What happens to the Propagation Speed (c)?
The propagation speed (c) of an ultrasound wave is determined only by the medium through which it travels. It is not affected by the frequency of the wave.
In this scenario, the medium remains soft tissue.
Answer: Therefore, the propagation speed (c) remains the same, approximately 1540 m/s.
2. What happens to the Wavelength (λ)?
We use the fundamental wave equation: c = f * λ (Propagation Speed = Frequency × Wavelength).
We know c is constant (1540 m/s) because the medium didn't change.
We observe that the frequency (f) doubled (from 5 MHz to 10 MHz).
Since c is constant, if f increases, λ must decrease proportionally to maintain the equality.
Let's calculate the initial wavelength at 5 MHz:
λ = c / f
λ = 1540 m/s / 5,000,000 Hz (Remember to convert MHz to Hz)
λ = 0.000308 meters or 0.308 mm
Now, let's calculate the new wavelength at 10 MHz:
λ = c / f
λ = 1540 m/s / 10,000,000 Hz
λ = 0.000154 meters or 0.154 mm
Answer: When the frequency doubled from 5 MHz to 10 MHz, the wavelength (λ) was halved (from 0.308 mm to 0.154 mm).`,
              keyPoints: [
                'Waves transfer energy, not matter. Sound is a longitudinal wave.',
                'Propagation speed (c) is determined only by the medium (stiffness and density).',
                'Frequency (f) is determined only by the sound source.',
                'Wavelength (λ) depends on both speed and frequency (λ = c/f) and is inversely related to frequency in a given medium.'
              ],
              examFocus: "Propagation speed (c) is medium-dependent. Frequency (f) is source-dependent. Wavelength (λ) is determined by both the frequency and the medium's propagation speed (inversely related to frequency, given a constant medium)."
            },
            {
              id: '1-2',
              title: 'Essential Wave Parameters: Wavelength, Frequency, Period, Amplitude',
              content: `Understanding the fundamental characteristics of waves is crucial for grasping how ultrasound works. These parameters describe various aspects of a sound wave and directly impact image quality and diagnostic information. Let's break them down.

1. Wavelength (λ)

Definition: Wavelength is the spatial length of one complete cycle of a wave. Imagine one full "S" shape of the wave.
Units: Typically measured in millimeters (mm) or centimeters (cm) in ultrasound.
Significance: Shorter wavelengths lead to better axial resolution (the ability to distinguish two objects lying one behind the other along the beam path).
Relationship: Wavelength is inversely proportional to frequency and directly proportional to the speed of sound in the medium:
λ = c / f (where c is the speed of sound and f is frequency)

2. Frequency (f)

Definition: Frequency is the number of cycles that occur in one second. It tells us how often a complete wave cycle passes a given point.
Units: Hertz (Hz), kilohertz (kHz), or megahertz (MHz) in ultrasound. One MHz is one million cycles per second.
Significance:
Higher frequency: Generally provides better resolution (shorter wavelength).
Lower frequency: Penetrates deeper into tissues (less attenuation).
Transducers are categorized by their frequency range (e.g., 5 MHz, 12 MHz).

3. Period (T)

Definition: Period is the time it takes for one complete cycle of a wave to occur.
Units: Typically microseconds (µs) in ultrasound.
Relationship: Period is the reciprocal of frequency:
T = 1 / f
This means if frequency increases, period decreases, and vice-versa.

4. Amplitude (A)

Definition: Amplitude is the maximum variation or deviation from the average or equilibrium value of a wave. It represents the "strength" or "magnitude" of the wave.
Units: Can be measured in various units depending on what aspect of the wave is being described:
Pascals (Pa) for pressure amplitude.
Decibels (dB) for relative amplitude or intensity.
Could also relate to particle displacement.
Significance: Amplitude is directly related to the intensity of the sound wave, which in turn relates to the brightness of the echoes on an ultrasound image.
Higher amplitude means a stronger echo, appearing brighter on the display.
Acoustic Power: Related to amplitude squared.

Summary of Key Relationships:

c = f × λ (Speed of sound = Frequency × Wavelength)
T = 1 / f (Period = 1 / Frequency)
Amplitude is related to intensity and brightness.
These parameters are fundamental to how we generate, transmit, receive, and interpret ultrasound waves. Mastering them is essential for success on the ARDMS SPI exam!

Interactive Simulation

Imagine you are performing an abdominal ultrasound on a patient. You've selected a 3.5 MHz transducer. The speed of sound in the average soft tissue is approximately 1540 m/s.
What is the period of the sound wave generated by this transducer, in microseconds (µs)?
What is the wavelength of this sound wave, in millimeters (mm)?
If you increase the output power on your ultrasound machine, how does this specifically affect the amplitude of the sound wave, and what visible change would you expect on the ultrasound image?
Let's break down these questions using the wave parameters we just discussed!
Calculating Period (T):
We know that Period (T) is the reciprocal of Frequency (f): T = 1 / f.
First, convert the frequency from MHz to Hz: 3.5 MHz = 3.5 × 10^6 Hz.
T = 1 / (3.5 × 10^6 Hz) ≈ 0.2857 × 10⁻⁶ seconds.
To express this in microseconds (µs), remember 1 µs = 10⁻⁶ seconds.
Therefore, T ≈ 0.2857 µs.
Calculating Wavelength (λ):
We use the relationship: λ = c / f, where c is the speed of sound and f is frequency.
c = 1540 m/s.
f = 3.5 × 10^6 Hz.
λ = 1540 m/s / (3.5 × 10^6 Hz) ≈ 0.00044 meters.
To express this in millimeters (mm), remember 1 meter = 1000 mm.
λ = 0.00044 m × 1000 mm/m = 0.44 mm.
Self-check: A 3.5 MHz wave having a wavelength around 0.44 mm in soft tissue is a typical value, making sense for clinical imaging.
Impact of Increasing Output Power:
Increasing the output power of the ultrasound machine directly increases the amplitude of the sound waves being transmitted into the patient.
A higher amplitude means a stronger initial sound wave. When this stronger wave encounters tissues and reflects back, the echoes will also have a higher amplitude.
Visible change on the ultrasound image: The reflected echoes with higher amplitude will be displayed as brighter on the monitor. This is because amplitude is directly related to the intensity of the sound, and higher intensity corresponds to increased brightness in the image. Be mindful that increasing output power also increases patient exposure to ultrasound energy (Acoustic Power).`,
              keyPoints: [
                'Wavelength (λ) is inversely proportional to frequency (f) and determines axial resolution.',
                'Period (T) is the reciprocal of frequency (T = 1/f).',
                'Amplitude (A) represents the wave\'s strength and corresponds to image brightness.',
                'The fundamental wave equation is c = f × λ.',
              ],
              examFocus: 'Be able to calculate Period (T = 1/f) and Wavelength (λ = c/f) from given values. Understand that increasing output power increases wave amplitude and image brightness.'
            },
            {
              id: '1-3',
              title: 'Key Timing Parameters: PRF, PRP, and Duty Factor',
              content: `Welcome! As you prepare for your ARDMS SPI exam, understanding pulsed wave operation is fundamental. Unlike continuous wave ultrasound, diagnostic ultrasound uses pulsed waves, meaning the transducer sends out short bursts of sound energy and then listens for echoes. This on-and-off cycle is crucial for creating images. Let's dive into the key timing parameters that govern this process:

Pulse Repetition Period (PRP)

The Pulse Repetition Period (PRP) is the time from the beginning of one transmit pulse to the beginning of the next transmit pulse. Think of it as the total time for one complete cycle of sending sound and then waiting to send the next sound.

Definition: The time elapsed between the start of two consecutive ultrasound pulses.
Units: Typically measured in microseconds (µs) or milliseconds (ms).
Relationship to Imaging Depth: To image deeper structures, the ultrasound machine must wait longer for echoes to return. This means a longer PRP is required for deeper imaging, and a shorter PRP for shallower imaging.

Pulse Repetition Frequency (PRF)

The Pulse Repetition Frequency (PRF) is the number of pulses emitted by the transducer per second. It tells us how often a new pulse is sent out.

Definition: The number of ultrasound pulses generated in one second.
Units: Measured in Hertz (Hz) or kilohertz (kHz).
Relationship to Imaging Depth: Because a longer PRP is needed for deeper imaging, fewer pulses can be sent per second. Therefore, a lower PRF is associated with deeper imaging, and a higher PRF with shallower imaging.

The Inverse Relationship between PRP and PRF

PRP and PRF are reciprocals of each other, meaning they are inversely related:

PRP = 1 / PRF
PRF = 1 / PRP

If you know one, you can always calculate the other!

Duty Factor (DF)

The Duty Factor (DF) is a dimensionless number that represents the fraction of time the ultrasound transducer is actively transmitting sound. It tells us how much of the time the system is 'talking' versus 'listening'.

Interactive Simulation

You are performing an ultrasound scan. The system is set to a Pulse Repetition Frequency (PRF) of 5 kHz and the Pulse Duration (PD) is 1 µs (microseconds). Calculate the Pulse Repetition Period (PRP) and the Duty Factor (DF) for these settings. What would happen to the PRP and PRF if you switched to a deeper imaging depth?
Let's walk through this step-by-step:
Calculate the Pulse Repetition Period (PRP):
We know that PRP = 1 / PRF.
Given PRF = 5 kHz = 5,000 Hz.
PRP = 1 / 5,000 Hz = 0.0002 seconds.
To convert this to microseconds (µs), multiply by 1,000,000: PRP = 0.0002 s * 1,000,000 µs/s = 200 µs.
So, the PRP is 200 µs.
Calculate the Duty Factor (DF):
We know that Duty Factor = Pulse Duration / PRP.
Given Pulse Duration (PD) = 1 µs.
We calculated PRP = 200 µs.
Duty Factor = 1 µs / 200 µs = 0.005.
As a percentage, DF = 0.005 * 100% = 0.5%.
So, the Duty Factor is 0.005 or 0.5%.
Impact of Deeper Imaging Depth:
When you switch to a deeper imaging depth, the ultrasound system needs more time for the sound pulse to travel to the target and for the echoes to return. This means the system must listen for a longer period before sending the next pulse.
Therefore, the Pulse Repetition Period (PRP) would increase (become longer).
Since PRF is the reciprocal of PRP (PRF = 1 / PRP), if PRP increases, the Pulse Repetition Frequency (PRF) would decrease (become lower).
This simulation demonstrates the fundamental relationships between these parameters and how they are adjusted to accommodate different imaging requirements, especially imaging depth.`,
              keyPoints: [
                'PRP is the total time from the start of one pulse to the start of the next.',
                'PRF is the number of pulses per second.',
                'PRP and PRF are inversely related (PRF = 1/PRP).',
                'Deeper imaging requires a longer PRP and therefore a lower PRF.',
                'Duty Factor is the fraction of time the transducer is actively transmitting (PD/PRP).'
              ],
              examFocus: 'Memorize the inverse relationship between PRP and PRF. Understand that increasing imaging depth necessitates a lower PRF to avoid range ambiguity. Know the formula for Duty Factor.'
            },
            {
              id: '1-4',
              title: 'Understanding the Ultrasound Pulse: PD and SPL',
              content: `Welcome! Today, we're diving into two fundamental concepts in pulsed wave ultrasound: Pulse Duration (PD) and Spatial Pulse Length (SPL). These parameters are crucial for understanding image quality, particularly axial resolution.

What is an Ultrasound Pulse?

In diagnostic ultrasound, we don't emit a continuous sound wave. Instead, the transducer transmits short bursts, or "pulses," of ultrasound energy. Each pulse consists of a few cycles of sound.

Pulse Duration (PD)

Definition: Pulse Duration (PD) is the actual time that a single ultrasound pulse is active, from the beginning to the end of the pulse.
Units: PD is measured in units of time, typically microseconds (µs).
Formula: PD can be calculated in two main ways:
PD = Number of Cycles (n) x Period (T)
Since Period (T) = 1 / Frequency (f), you can also say PD = Number of Cycles (n) / Frequency (f)
Key Points:
PD is determined by the transducer's design (number of cycles it emits per pulse) and the operating frequency.
It's a fixed value for a given transducer and imaging mode; it does NOT change with imaging depth.
A shorter PD is desirable for better image quality, specifically for axial resolution.

Spatial Pulse Length (SPL)

Definition: Spatial Pulse Length (SPL) is the physical length or distance that a single ultrasound pulse occupies in space, from the beginning to the end of the pulse.
Units: SPL is measured in units of distance, typically millimeters (mm).
Formula: SPL can be calculated in two main ways:
SPL = Number of Cycles (n) x Wavelength (λ)
Since Wavelength (λ) = Speed of Sound (c) / Frequency (f), you can also say SPL = Number of Cycles (n) x (Speed of Sound (c) / Frequency (f))
Alternatively, and very importantly, SPL = Pulse Duration (PD) x Speed of Sound (c)
Key Points:
SPL is determined by the number of cycles in the pulse, the operating frequency, and the speed of sound in the medium.
Like PD, SPL is a fixed value for a given transducer and pulse, and does NOT change with imaging depth.
A shorter SPL is directly correlated with better axial resolution. This means the system can differentiate between two structures that are close together along the path of the sound beam.

PD vs. SPL: The Critical Difference

The most important distinction is their fundamental nature:

PD is a measure of TIME.
SPL is a measure of DISTANCE.

Think of it this way: if you're a car, your PD is how long your engine is running for a single trip. Your SPL is how long the car itself is, bumper to bumper.

Both PD and SPL are optimized to be as short as possible in diagnostic ultrasound to improve image clarity by enhancing axial resolution. This is typically achieved by using transducers that emit fewer cycles per pulse (often 2-4 cycles) and/or higher frequencies (which result in shorter wavelengths and shorter periods).

Keep practicing these concepts; they're foundational for understanding many aspects of ultrasound image formation!

Interactive Simulation

You are working with an ultrasound system and need to select a transducer. You have two options:
Transducer X: Produces a pulse with 2 cycles, operating at 7 MHz.
Transducer Y: Produces a pulse with 4 cycles, operating at 3.5 MHz.
Assume the speed of sound in tissue is 1540 m/s (or 1.54 mm/µs).
Calculate the Pulse Duration (PD) and Spatial Pulse Length (SPL) for both transducers. Which transducer is likely to provide better axial resolution, and why?
Let's break down the calculations for each transducer:
Transducer X:
Frequency (f): 7 MHz
Number of cycles (n): 2
Speed of Sound (c): 1.54 mm/µs
Calculate Period (T): T = 1 / f = 1 / 7 MHz = 0.143 µs
Calculate Pulse Duration (PD_X): PD_X = n x T = 2 cycles x 0.143 µs/cycle = 0.286 µs
Calculate Wavelength (λ): λ = c / f = (1.54 mm/µs) / 7 MHz = 0.22 mm
Calculate Spatial Pulse Length (SPL_X): SPL_X = n x λ = 2 cycles x 0.22 mm/cycle = 0.44 mm (Alternatively, using PD: SPL_X = PD_X x c = 0.286 µs x 1.54 mm/µs = 0.44 mm)
Transducer Y:
Frequency (f): 3.5 MHz
Number of cycles (n): 4
Speed of Sound (c): 1.54 mm/µs
Calculate Period (T): T = 1 / f = 1 / 3.5 MHz = 0.286 µs
Calculate Pulse Duration (PD_Y): PD_Y = n x T = 4 cycles x 0.286 µs/cycle = 1.144 µs
Calculate Wavelength (λ): λ = c / f = (1.54 mm/µs) / 3.5 MHz = 0.44 mm
Calculate Spatial Pulse Length (SPL_Y): SPL_Y = n x λ = 4 cycles x 0.44 mm/cycle = 1.76 mm (Alternatively, using PD: SPL_Y = PD_Y x c = 1.144 µs x 1.54 mm/µs = 1.76 mm)
Comparison and Axial Resolution:
Transducer X: PD = 0.286 µs, SPL = 0.44 mm
Transducer Y: PD = 1.144 µs, SPL = 1.76 mm
Transducer X has a significantly shorter Spatial Pulse Length (SPL) (0.44 mm) compared to Transducer Y (1.76 mm). A shorter SPL directly results in better axial resolution. This means Transducer X would be able to distinguish between two structures positioned one in front of the other (along the path of the ultrasound beam) more effectively than Transducer Y, leading to a clearer, more detailed image along that axis.`,
              keyPoints: [
                'Pulse Duration (PD) is the time of the pulse (µs).',
                'Spatial Pulse Length (SPL) is the length of the pulse (mm).',
                'Axial resolution is determined by SPL (specifically, Axial Res. = SPL / 2).',
                'A shorter SPL (fewer cycles, higher frequency) leads to better axial resolution.',
                'PD and SPL are determined by the source and medium and do not change with depth.'
              ],
              examFocus: 'Memorize the formula for axial resolution: SPL/2. Understand that to improve axial resolution, you need a shorter pulse, which is achieved with fewer cycles per pulse and a higher frequency transducer.'
            },
            {
              id: '1-5',
              title: 'Sound Waves: The Foundation of Ultrasound',
              content: `Welcome, future sonographers! Understanding sound waves is the absolute cornerstone of ultrasound physics. Let's break down what they are and how they work.

What is a Sound Wave?

A sound wave is a type of mechanical, longitudinal wave that travels through a medium by causing particles within that medium to oscillate.

Mechanical Wave: This means it requires a medium (like tissue, water, or air) to propagate. Sound cannot travel through a vacuum, unlike electromagnetic waves (like light or X-rays).
Longitudinal Wave: This is crucial! In a longitudinal wave, the particles of the medium oscillate (move back and forth) parallel to the direction that the wave is traveling. Imagine a Slinky being pushed and pulled: the coils move back and forth along the length of the Slinky, and the wave travels along the length of the Slinky.

Compressions and Rarefactions

As a sound wave propagates, it creates alternating regions within the medium:

Compressions: These are regions where the particles of the medium are squeezed together. Consequently, these regions have:

High pressure
High density
High particle concentration

Rarefactions: These are regions where the particles of the medium are spread apart. Consequently, these regions have:

Low pressure
Low density
Low particle concentration

These compressions and rarefactions are what travel through the tissue, carrying energy from the ultrasound transducer to the area of interest and back.

Acoustic Variables

Ultrasound waves are defined by changes in certain physical quantities of the medium. These are known as acoustic variables:

Pressure: The concentration of force within the wave (measured in Pascals, Pa).
Density: The concentration of mass within the wave (measured in kg/m³).
Particle Motion/Distance: The back-and-forth movement of individual particles in the medium (measured in units of distance like mm or µm).

When a sound wave passes, these acoustic variables fluctuate rhythmically from their normal, undisturbed values. For example, during a compression, pressure and density increase, and particles move closer together. During a rarefaction, they decrease, and particles move apart.

Energy Transfer, Not Matter Transfer

It's vital to remember that sound waves transfer energy, not matter. The individual particles of the medium do not travel along with the wave. Instead, they oscillate locally around their equilibrium positions, transmitting the energy to their neighboring particles, which then do the same. This chain reaction is how the wave propagates through the medium.

Interactive Simulation

Imagine you're performing an ultrasound scan of a patient's thyroid gland. The transducer emits a sound wave pulse. As this pulse travels through the thyroid tissue, what specific physical changes occur within the tissue, and how do the individual cells/particles of the thyroid react to the passage of this wave?
Let's walk through what happens when that ultrasound pulse enters the thyroid tissue:
Tissue Particle Oscillation: As the sound wave, a longitudinal wave, propagates through the thyroid, the individual cells and particles within the tissue do not travel along with the wave. Instead, they oscillate (move back and forth) around their original resting positions. Crucially, this motion is parallel to the direction the sound wave is traveling.
Creation of Compressions: As the particles are pushed forward, they momentarily crowd together, creating regions of compression. In these compressed regions, the thyroid tissue experiences:
Increased Pressure: The force per unit area on the tissue increases.
Increased Density: The mass per unit volume of the tissue temporarily rises.
Increased Particle Concentration: The individual cells/molecules are packed more closely together.
Creation of Rarefactions: As the particles then move backward, they spread apart from each other, creating regions of rarefaction. In these rarefied regions, the pressure, density, and particle concentration decrease below their normal levels.
Energy Propagation: This cycle of compression and rarefaction passes from one particle to the next, transferring the sound energy deep into the thyroid, allowing us to image it, even though the tissue itself stays in the neck!`,
              keyPoints: [
                'Sound is a mechanical, longitudinal wave.',
                'It requires a medium and cannot travel in a vacuum.',
                'Particles move parallel to wave propagation.',
                'Compressions are high pressure/density; Rarefactions are low pressure/density.',
                'Acoustic variables are Pressure, Density, and Particle Motion.'
              ],
              examFocus: 'Identify sound as mechanical and longitudinal. Know the three acoustic variables. Understand the difference between wave propagation and particle motion.'
            }
          ],
          quiz: {
            questions: [
              {
                id: 'q1-1',
                questionText: 'Sound waves are best described as:',
                options: [
                  'Transverse, mechanical waves',
                  'Longitudinal, mechanical waves',
                  'Transverse, electromagnetic waves',
                  'Longitudinal, electromagnetic waves'
                ],
                correctAnswer: 'Longitudinal, mechanical waves',
                explanation: 'Sound is a mechanical wave because it requires a medium, and it is longitudinal because the particles move parallel to the direction of the wave.'
              },
              {
                id: 'q1-2',
                questionText: 'Which of the following is NOT an acoustic variable?',
                options: [
                  'Pressure',
                  'Density',
                  'Propagation Speed',
                  'Particle Motion'
                ],
                correctAnswer: 'Propagation Speed',
                explanation: 'The three acoustic variables that change as a sound wave propagates are Pressure, Density, and Particle Motion. Propagation speed is a parameter determined by the medium.'
              },
              {
                id: 'q1-3',
                questionText: 'In a longitudinal wave, particles move \_\_\_\_\_\_\_\_\_\_ to the direction of wave propagation.',
                options: [
                  'Perpendicular',
                  'Parallel',
                  'In a circle',
                  'Randomly'
                ],
                correctAnswer: 'Parallel',
                explanation: 'This is the defining characteristic of a longitudinal wave. Think of a Slinky moving back and forth.'
              },
              {
                id: 'q1-4',
                questionText: 'If the frequency of a sound wave is doubled, what happens to the period?',
                options: [
                  'It is doubled',
                  'It is halved',
                  'It remains the same',
                  'It is squared'
                ],
                correctAnswer: 'It is halved',
                explanation: 'Frequency and Period are reciprocals (inversely related). If one doubles, the other must be halved.'
              },
              {
                id: 'q1-5',
                questionText: 'Which parameter is determined by both the source and the medium?',
                options: [
                  'Frequency',
                  'Period',
                  'Propagation Speed',
                  'Wavelength'
                ],
                correctAnswer: 'Wavelength',
                explanation: 'Wavelength equals Speed divided by Frequency. Speed is determined by the medium, and Frequency is determined by the source. Therefore, Wavelength depends on both.'
              }
            ]
          }
        }
      ]
    }
  ]
};
