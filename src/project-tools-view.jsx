import React from 'react';
import { localToolHref, translateProjectText } from './project-tools-locale.mjs';

export function translateProjectTree(node, code, translate = translateProjectText) {
  if (typeof node === 'string') return translate(node, code);
  if (Array.isArray(node)) return node.map(child => translateProjectTree(child, code, translate));
  if (!React.isValidElement(node) || node.props.translate === 'no') return node;
  const props = {};
  for (const key of ['aria-label', 'placeholder', 'title', 'alt', 'label', 'error', 'unit', 'category']) {
    if (typeof node.props[key] === 'string') props[key] = translate(node.props[key], code);
  }
  if (typeof node.props.href === 'string') props.href = localToolHref(node.props.href, code);
  if (node.type === 'option' && node.props.value === undefined && typeof node.props.children === 'string') props.value = node.props.children;
  if (node.props.children !== undefined) props.children = React.Children.map(node.props.children, child => translateProjectTree(child, code, translate));
  return React.cloneElement(node, props);
}
