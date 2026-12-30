using Microsoft.AspNetCore.Mvc;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;
using static DawesRollViewerAPI.Enum.DRVEnum;

namespace DawesRollViewerAPI.Model
{
    public class Indian
    {
        [Required]
        [Key]
        [DatabaseGenerated(DatabaseGeneratedOption.Identity)]
        public int ID { get; set; }

  
        public int Page { get; set; }

        public string Tribe { get; set; }

      
        public string LastName { get; set; }

        public string? FirstName { get; set; }

        public string? MiddleName { get; set; }
        public string? Suffix { get; set; }

        public int? Age { get; set; }

        public string? Year { get; set; }

        public string? Sex { get; set; }
        public string? Source { get; set; }
        public string? TribeRelationship { get; set; }
    }

    public class DawesRollIndian : Indian
    {
        public DawesRollIndian() { }
        // percentage
        public string? Blood { get; set; }

        //  public Relationship Relationship { get; set; }
        public string? Relationship { get; set; }
        public int? RollNum { get; set; }

        public string? CardLink { get; set; }
        public string? CardImageLink { get; set; }

        public string? DocketLink { get; set; }
        public string? DocketImageLink { get; set; }

        public string? Decision { get; set; }

    }

    public class CatawbaRollIndian : Indian
    {
        public string? BirthYear { get; set; }
        public string? BirthState { get; set; }
        public string? FatherName { get; set; }
        public string? MotherName { get; set; }
        public int? CensusYear { get; set; }
        public string? CensusLocation { get; set; }
        public string? CensusLink { get; set; }
        public string? CatawbaRollsLink { get; set; }
    }

    public class GuionMillerIndian : Indian
    {
        public string? State { get; set; }
        public string? RollLink { get; set; }
        public string? CensusLink { get; set; }
        public int? RollNum { get; set; }
    }

    public class Cherokee : DawesRollIndian
    {
        public Cherokee() { }
    }
    public class Choctaw : DawesRollIndian
    {
        public Choctaw() { }
    }
    public class Chickasaw : DawesRollIndian
    {
        public Chickasaw() { }
    }
    public class Creek : DawesRollIndian
    {
        public Creek() { }
    }
    public class Seminole : DawesRollIndian
    {
        public Seminole() { }
    }

    public class Catawba : CatawbaRollIndian
    {
        public Catawba() { }
    }

    public class GuionMiller : GuionMillerIndian
    {
        public GuionMiller() { }
    }
}
