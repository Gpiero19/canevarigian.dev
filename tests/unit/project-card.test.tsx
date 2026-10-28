import { render, screen } from '@testing-library/react';
import { describe, it, expect } from 'vitest';
import ProjectCard from '@/components/ui/ProjectCard';

const baseProps = {
  name: 'example-repo',
  description: 'An example project',
  language: 'TypeScript',
  stars: 0,
  index: 0,
};

describe('ProjectCard', () => {
  it('renders no GitHub link when url is absent', () => {
    render(<ProjectCard {...baseProps} />);
    expect(screen.queryByRole('link', { name: /github/i })).not.toBeInTheDocument();
  });

  it('renders a GitHub link when url is present', () => {
    render(<ProjectCard {...baseProps} url="https://github.com/Gpiero19/example-repo" />);
    const link = screen.getByRole('link', { name: /github/i });
    expect(link).toHaveAttribute('href', 'https://github.com/Gpiero19/example-repo');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
    expect(link).toHaveAttribute('target', '_blank');
  });

  it('renders a custom primary link label', () => {
    render(
      <ProjectCard
        {...baseProps}
        liveUrl="https://www.elculto.art"
        primaryLinkLabel="Visit El Culto"
      />,
    );
    expect(screen.getByRole('link', { name: /visit el culto/i })).toHaveAttribute(
      'href',
      'https://www.elculto.art',
    );
  });

  it('defaults the primary link label to Live Demo when not provided', () => {
    render(<ProjectCard {...baseProps} liveUrl="https://example.com" />);
    expect(screen.getByRole('link', { name: /live demo/i })).toBeInTheDocument();
  });

  it('renders secondary links with correct rel, target, and accessible names', () => {
    render(
      <ProjectCard
        {...baseProps}
        secondaryLinks={[
          {
            label: 'YouTube',
            url: 'https://www.youtube.com/@ElCulto_Official',
            ariaLabel: 'El Culto on YouTube (opens in new tab)',
          },
          {
            label: 'Instagram',
            url: 'https://www.instagram.com/elculto_official/',
            ariaLabel: 'El Culto on Instagram (opens in new tab)',
          },
        ]}
      />,
    );

    const youtube = screen.getByRole('link', { name: 'El Culto on YouTube (opens in new tab)' });
    expect(youtube).toHaveAttribute('href', 'https://www.youtube.com/@ElCulto_Official');
    expect(youtube).toHaveAttribute('rel', 'noopener noreferrer');
    expect(youtube).toHaveAttribute('target', '_blank');

    const instagram = screen.getByRole('link', { name: 'El Culto on Instagram (opens in new tab)' });
    expect(instagram).toHaveAttribute('href', 'https://www.instagram.com/elculto_official/');
    expect(instagram).toHaveAttribute('rel', 'noopener noreferrer');
    expect(instagram).toHaveAttribute('target', '_blank');
  });
});
