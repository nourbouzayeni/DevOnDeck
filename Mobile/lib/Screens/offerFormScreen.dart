import 'package:flutter/material.dart';

import '../api.dart';
import '../Models/jobOffer.dart';
import '../Services/offersService.dart';

class OfferFormScreen extends StatefulWidget {
  final Api api;
  final JobOffer? offer;

  const OfferFormScreen({super.key, required this.api, this.offer});

  @override
  State<OfferFormScreen> createState() => _OfferFormScreenState();
}

class _OfferFormScreenState extends State<OfferFormScreen> {
  final formKey = GlobalKey<FormState>();
  late final title = TextEditingController(text: widget.offer?.title ?? '');
  late final description = TextEditingController(text: widget.offer?.description ?? '');
  late final companyName = TextEditingController(text: widget.offer?.companyName ?? '');
  late final location = TextEditingController(text: widget.offer?.location ?? '');
  late final skills = TextEditingController(text: widget.offer?.requiredSkills.join(', ') ?? '');
  late final deadline = TextEditingController(text: widget.offer?.deadline ?? '');
  String contractType = 'CDI';
  bool saving = false;

  static const contractTypes = ['CDI', 'CDD', 'STAGE', 'FREELANCE', 'ALTERNANCE'];

  @override
  void initState() {
    super.initState();
    final existing = widget.offer?.contractType;
    if (existing != null && contractTypes.contains(existing)) contractType = existing;
  }

  @override
  void dispose() {
    title.dispose();
    description.dispose();
    companyName.dispose();
    location.dispose();
    skills.dispose();
    deadline.dispose();
    super.dispose();
  }

  String? requiredValue(String? value) =>
      value == null || value.trim().isEmpty ? 'Champ obligatoire' : null;

  Future<void> save() async {
    if (!formKey.currentState!.validate()) return;
    setState(() => saving = true);
    final skillList = skills.text.split(',').map((s) => s.trim()).where((s) => s.isNotEmpty).toSet().toList();
    final data = <String, dynamic>{
      'title': title.text.trim(),
      'description': description.text.trim(),
      'companyName': companyName.text.trim(),
      'location': location.text.trim().isEmpty ? null : location.text.trim(),
      'contractType': contractType,
      'requiredSkills': skillList,
      'deadline': deadline.text.trim().isEmpty ? null : deadline.text.trim(),
    };
    try {
      final service = OffersService(widget.api);
      if (widget.offer == null) {
        await service.create(data);
      } else {
        await service.update(widget.offer!.id, data);
      }
      if (mounted) Navigator.pop(context, true);
    } catch (e) {
      if (mounted) {
        ScaffoldMessenger.of(context).showSnackBar(SnackBar(content: Text('$e')));
      }
    } finally {
      if (mounted) setState(() => saving = false);
    }
  }

  @override
  Widget build(BuildContext context) => Scaffold(
    appBar: AppBar(title: Text(widget.offer == null ? 'Publier une offre' : 'Modifier l’offre')),
    body: Form(
      key: formKey,
      child: ListView(
        padding: const EdgeInsets.all(16),
        children: [
          TextFormField(controller: title, decoration: const InputDecoration(labelText: 'Titre'), validator: requiredValue),
          TextFormField(controller: description, decoration: const InputDecoration(labelText: 'Description'), minLines: 3, maxLines: 6, validator: requiredValue),
          TextFormField(controller: companyName, decoration: const InputDecoration(labelText: 'Entreprise'), validator: requiredValue),
          TextFormField(controller: location, decoration: const InputDecoration(labelText: 'Lieu')),
          DropdownButtonFormField<String>(
            initialValue: contractType,
            decoration: const InputDecoration(labelText: 'Type de contrat'),
            items: contractTypes.map((type) => DropdownMenuItem(value: type, child: Text(type))).toList(),
            onChanged: (value) => setState(() => contractType = value ?? 'CDI'),
          ),
          TextFormField(controller: skills, decoration: const InputDecoration(labelText: 'Compétences (séparées par des virgules)'), validator: requiredValue),
          TextFormField(controller: deadline, decoration: const InputDecoration(labelText: 'Date limite (AAAA-MM-JJ, facultative)'), keyboardType: TextInputType.datetime, validator: (value) {
            if (value == null || value.trim().isEmpty) return null;
            return RegExp(r'^\d{4}-\d{2}-\d{2}$').hasMatch(value.trim()) ? null : 'Utilisez le format AAAA-MM-JJ';
          }),
          const SizedBox(height: 20),
          FilledButton(onPressed: saving ? null : save, child: Text(saving ? 'Enregistrement…' : 'Enregistrer')),
        ],
      ),
    ),
  );
}
