import {
  Canvas,
  Controls,
  Description,
  DocsContext,
  Heading,
  Markdown,
  Primary,
  Subheading,
  Title,
  Unstyled,
} from '@storybook/addon-docs/blocks';
import { useContext, type ReactNode } from 'react';
import { Decision, DoAndDont, Keys, Tag } from './blocks';

/** What a story file can add to its page, beside the stories. */
export interface PageNotes {
  /** The name of the component in Figma. */
  figma?: string;
  /** Who decided what, and why. */
  decisions?: { title: string; date: string; text: string }[];
  guidelines?: { do: { example: ReactNode; text: string }; dont: { example: ReactNode; text: string } }[];
  /** What each key does, for people who don't use a mouse or a finger. */
  keyboard?: [key: string, action: string][];
}

/** The same page for every component: what it is, its options, its features, how to use it, and why it is like this. */
export function ComponentPage() {
  const context = useContext(DocsContext);
  const [primary, ...features] = context.componentStories();
  const notes = (primary?.parameters.notes ?? {}) as PageNotes;

  return (
    <>
      <Title />
      <Description />
      {notes.figma && (
        <Unstyled>
          <Tag>In Figma: {notes.figma}</Tag>
        </Unstyled>
      )}
      <Primary />

      <Heading>Options</Heading>
      <Controls />

      {features.length > 0 && <Heading>Features</Heading>}
      {features.map((story) => (
        <section key={story.id}>
          <Subheading>{story.name}</Subheading>
          {story.parameters.about && <Markdown>{story.parameters.about as string}</Markdown>}
          <Canvas of={story.moduleExport} />
        </section>
      ))}

      {notes.guidelines && (
        <>
          <Heading>How to use it</Heading>
          <Unstyled>
            {notes.guidelines.map((pair) => (
              <DoAndDont key={pair.do.text} {...pair} />
            ))}
          </Unstyled>
        </>
      )}

      {notes.decisions && (
        <>
          <Heading>Why it is like this</Heading>
          <Unstyled>
            {notes.decisions.map((decision) => (
              <Decision key={decision.title} {...decision} />
            ))}
          </Unstyled>
        </>
      )}

      {notes.keyboard && (
        <>
          <Heading>Keyboard</Heading>
          <Unstyled>
            <Keys rows={notes.keyboard} />
          </Unstyled>
        </>
      )}
    </>
  );
}
