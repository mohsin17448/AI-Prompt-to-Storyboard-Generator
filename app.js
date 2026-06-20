const ideaInput = document.getElementById('ideaInput');
const generateBtn = document.getElementById('generateBtn');
const output = document.getElementById('output');

function escapeHtml(value) {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function buildScene(idea, sceneNumber) {
  return {
    sceneNumber,
    title: `Scene ${sceneNumber}: ${['Setup', 'Challenge', 'Resolution'][sceneNumber - 1]}`,
    summary: `This scene advances the idea: "${idea}" with a clear visual beat ${sceneNumber}.`,
    imagePrompt: `Cinematic frame of ${idea}, scene ${sceneNumber}, ultra-detailed, storyboarding style, 16:9 composition`,
    videoPrompt: `Animate scene ${sceneNumber} of ${idea} with smooth character movement, cinematic pacing, 6-second shot`,
    cameraDirection:
      [
        'Wide establishing shot that introduces the world and key character.',
        'Medium tracking shot following the key action and conflict.',
        'Close-up then pull-back reveal to close the story beat.'
      ][sceneNumber - 1],
    lighting:
      [
        'Soft morning light with warm highlights and gentle shadows.',
        'Higher contrast midday lighting to emphasize tension.',
        'Golden-hour rim light for an uplifting finish.'
      ][sceneNumber - 1],
    dialoguePrompt: `Write 1-2 lines of dialogue for scene ${sceneNumber} that reflect the story beat of ${idea}.`,
    soundDesignPrompt: `Design ambient and foley layers for scene ${sceneNumber} of ${idea}, include one signature sound motif.`
  };
}

function generateStoryboard(idea) {
  const scenes = [1, 2, 3].map((number) => buildScene(idea, number));

  return {
    title: `Storyboard for: ${idea}`,
    characterConsistency: [
      'Keep the main character wardrobe and color palette consistent across all scenes.',
      'Maintain the same face shape, hair style, and key accessories in every image/video prompt.',
      'Preserve personality through repeated gestures and posture language.'
    ],
    scenes
  };
}

function renderStoryboard(storyboard) {
  output.innerHTML = '';
  const safeTitle = escapeHtml(storyboard.title);

  const header = document.createElement('article');
  header.className = 'storyboard-header';
  header.innerHTML = `<h2>${safeTitle}</h2><p>Generated with mock logic. Replace this with real AI API calls later.</p>`;

  const characterSection = document.createElement('article');
  characterSection.className = 'section';
  characterSection.innerHTML = `
    <h2>Character Consistency Notes</h2>
    <ul>${storyboard.characterConsistency.map((note) => `<li>${escapeHtml(note)}</li>`).join('')}</ul>
  `;

  const sceneGrid = document.createElement('div');
  sceneGrid.className = 'scene-grid';

  storyboard.scenes.forEach((scene) => {
    const sceneCard = document.createElement('article');
    sceneCard.className = 'scene';
    sceneCard.innerHTML = `
      <h3>${escapeHtml(scene.title)}</h3>
      <p><strong>Storyboard Beat:</strong> ${escapeHtml(scene.summary)}</p>
      <p><strong>Image Prompt:</strong> ${escapeHtml(scene.imagePrompt)}</p>
      <p><strong>Video Animation Prompt:</strong> ${escapeHtml(scene.videoPrompt)}</p>
      <p><strong>Camera Direction:</strong> ${escapeHtml(scene.cameraDirection)}</p>
      <p><strong>Lighting Suggestion:</strong> ${escapeHtml(scene.lighting)}</p>
      <p><strong>Dialogue Prompt:</strong> ${escapeHtml(scene.dialoguePrompt)}</p>
      <p><strong>Sound Design Prompt:</strong> ${escapeHtml(scene.soundDesignPrompt)}</p>
    `;
    sceneGrid.appendChild(sceneCard);
  });

  output.append(header, characterSection, sceneGrid);
  output.classList.remove('hidden');
}

generateBtn.addEventListener('click', () => {
  const idea = ideaInput.value.trim();

  if (!idea) {
    output.classList.remove('hidden');
    output.innerHTML = '<article class="section"><p>Please enter a video idea to generate a storyboard.</p></article>';
    return;
  }

  const storyboard = generateStoryboard(idea);
  renderStoryboard(storyboard);
});
